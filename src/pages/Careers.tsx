import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { PageHero, CtaBand } from "../components/Bits";
import { ROLES } from "../data/company";
import { EMAIL, wa } from "../lib/format";

export default function Careers() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Work with <span className="serif-italic font-normal text-brand-300">us</span>
          </>
        }
        sub="We hire people who care about craft, communicate clearly and treat client budgets like their own."
        chips={["Remote", "Flexible hours", "Performance bonuses", "Direct mentorship"]}
      />

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-5">
          {ROLES.map((r, i) => (
            <Reveal key={r.t} delay={i * 0.06}>
              <div className="card-xl p-7 sm:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="display text-2xl font-black tracking-[-0.035em] text-bone">{r.t}</h2>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-brand-300">{r.type}</p>
                  </div>
                  <a
                    href={wa(`Hi Grow Karoo, I want to apply for the ${r.t} role.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill h-12 bg-brand px-6 text-sm text-white hover:bg-brand-600"
                  >
                    Apply now <Icon name="arrow-up-right" className="h-4 w-4" />
                  </a>
                </div>
                <p className="mt-4 text-sm leading-7 text-ash">{r.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {r.skills.map((s) => (
                    <span key={s} className="rounded-full border border-white/12 px-3.5 py-1.5 text-xs font-semibold text-ash">{s}</span>
                  ))}
                </div>
                <p className="mt-5 text-xs font-semibold text-dust">
                  Send your portfolio or work samples on WhatsApp, or email {EMAIL} with the subject “Application — {r.t}”.
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand title="Not a fit? Introduce yourself anyway." sub="We keep good people in mind when client work grows. Send us what you do and why you enjoy it." />
    </>
  );
}