import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icon";
import { SERVICES } from "../data/services";
import { inr, wa } from "../lib/format";
import { useQuote } from "./QuoteContext";

const QUIZ = [
  { q: "What is the main outcome you want in the next 90 days?", opts: [["A professional website", "website"], ["More calls from Google search", "seo"], ["Regular social media presence", "social"], ["Immediate enquiries from ads", "ads"], ["More repeat business on WhatsApp", "whatsapp"], ["Everything — a full plan", "full"]] },
  { q: "What stage is your business in?", opts: [["Just starting out", "new"], ["Established with steady customers", "established"], ["Growing and ready to scale", "scaling"]] },
  { q: "Do you already have a website?", opts: [["No website yet", "none"], ["Yes, but outdated or slow", "old"], ["Yes, and it works well", "good"]] },
  { q: "Approximate monthly marketing budget?", opts: [["Under ₹10,000", "low"], ["₹10,000 – ₹25,000", "mid"], ["₹25,000 – ₹50,000", "high"], ["Above ₹50,000", "veryhigh"]] },
];

export const ServiceFinder = () => {
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState<string[]>([]);
  const { openQuote } = useQuote();

  const pick = (v: string) => {
    const next = [...ans];
    next[step] = v;
    setAns(next);
    setStep(step + 1);
  };

  const reset = () => {
    setAns([]);
    setStep(0);
  };

  const done = step >= QUIZ.length;
  const [goal, stage, site, budget] = ans;

  const recs: { slug: string; plan: string }[] = [];
  if (goal === "website" || site === "none") recs.push({ slug: "website-development", plan: site === "none" ? "Starter Website" : "Business Website" });
  if (goal === "seo" || goal === "full") recs.push({ slug: "seo", plan: budget === "low" ? "Local SEO" : "Growth SEO" });
  if (goal === "social" || goal === "full") recs.push({ slug: "social-media", plan: "Growth" });
  if (goal === "whatsapp" || goal === "full") recs.push({ slug: "whatsapp-marketing", plan: "Growth" });
  if (goal === "ads" || goal === "full") recs.push({ slug: "meta-ads", plan: "Growth" });
  if (goal === "ads" || goal === "full" || stage === "scaling") recs.push({ slug: "lead-generation", plan: "Launch" });
  if (site === "old" && goal !== "website") recs.unshift({ slug: "website-development", plan: "Speed optimisation + refresh" });

  const seen = new Set<string>();
  const list = recs.filter((r) => (seen.has(r.slug) ? false : (seen.add(r.slug), true))).slice(0, 3);
  const services = list.map((r) => SERVICES.find((s) => s.slug === r.slug)!).filter(Boolean);
  const total = services.reduce((a, s) => a + s.startingAt, 0);

  return (
    <div className="card-xl p-6 sm:p-10">
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-dust">
          {done ? "Your recommendation" : `Question ${step + 1} of ${QUIZ.length}`}
        </p>
        <div className="h-1.5 w-40 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-brand transition-all duration-500" style={{ width: `${done ? 100 : ((step + 1) / QUIZ.length) * 100}%` }} />
        </div>
      </div>

      {!done ? (
        <div className="mt-7">
          <h3 className="display text-2xl font-black leading-tight tracking-[-0.03em] text-bone sm:text-3xl">{QUIZ[step].q}</h3>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {QUIZ[step].opts.map(([label, value]) => (
              <button
                key={value}
                onClick={() => pick(value)}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.03] p-5 text-left text-sm font-bold text-bone transition hover:-translate-y-0.5 hover:border-brand hover:bg-brand/10"
              >
                {label}
                <Icon name="arrow-up-right" className="h-4 w-4 text-dust transition group-hover:text-brand-300" />
              </button>
            ))}
          </div>
          {step > 0 && (
            <button onClick={() => setStep(step - 1)} className="mt-5 text-xs font-bold text-dust hover:text-bone">
              ← Previous question
            </button>
          )}
        </div>
      ) : (
        <div className="mt-7">
          <div className="rounded-3xl bg-bone p-6 text-ink sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/60">Recommended for you</p>
            <h3 className="display mt-2 text-2xl font-black tracking-[-0.035em] sm:text-3xl">
              {services.length > 1 ? `A connected stack of ${services.length} services` : "Start with one focused service"}
            </h3>
            <div className="mt-5 space-y-2.5">
              {services.map((sv, i) => (
                <Link
                  key={sv.slug}
                  to={`/services/${sv.slug}`}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-ink/12 bg-white p-4 transition hover:border-ink"
                >
                  <span className="flex items-center gap-3 text-sm font-bold">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-bone">
                      <Icon name={sv.icon} className="h-4 w-4" />
                    </span>
                    {sv.name}
                  </span>
                  <span className="text-xs font-semibold text-ink/60">Suggested: {list[i].plan}</span>
                </Link>
              ))}
            </div>
            <p className="mt-5 text-sm font-bold">
              Indicative starting investment: <span className="display text-xl font-black">{inr(total)}</span>{" "}
              <span className="text-xs font-semibold text-ink/60">(exact scope confirmed after a call)</span>
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button onClick={() => openQuote({ service: services.map((s) => s.shortName).join(" + ") })} className="btn-pill h-12 bg-brand px-6 text-sm text-white hover:bg-brand-600">
              Get a detailed quote
            </button>
            <a
              href={wa("Hi Grow Karoo, I took the service finder quiz. My recommended services: " + services.map((s) => s.shortName).join(", ") + ".")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill h-12 bg-whatsapp px-6 text-sm text-white"
            >
              <Icon name="message-circle" className="h-4 w-4" /> Discuss on WhatsApp
            </a>
            <button onClick={reset} className="btn-pill h-12 border border-white/15 px-6 text-sm text-bone hover:bg-white/10">
              Retake quiz
            </button>
          </div>
        </div>
      )}
    </div>
  );
};