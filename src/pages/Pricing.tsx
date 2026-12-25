import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { PageHero, SectionHead, CtaBand, PackageCard, Accordion } from "../components/Bits";
import { RoiEstimator } from "../components/RoiEstimator";
import { SERVICES } from "../data/services";
import { COMBOS, ADDONS } from "../data/company";
import { FAQS } from "../data/faq";
import { inr } from "../lib/format";
import { useQuote } from "../components/QuoteContext";

export default function Pricing() {
  const { openQuote } = useQuote();
  const billing = FAQS.filter((f) => f.cat === "Pricing & Billing");

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Transparent prices, <span className="serif-italic font-normal text-brand-300">no surprises</span>
          </>
        }
        sub="Choose a single service or a connected stack. Ad spend is always paid directly to the platform — we never mark it up. GST extra as applicable."
        chips={["50% advance, balance on delivery", "Monthly plans: 30 days' notice", "10% off annual billing"]}
        actions={
          <button onClick={() => openQuote()} className="btn-pill h-14 bg-brand px-7 text-sm text-white hover:bg-brand-600">
            Request a written quotation <Icon name="arrow-up-right" className="h-4 w-4" />
          </button>
        }
      />

      {/* Stacks */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHead eyebrow="Connected stacks" title={<>Bundles that <span className="serif-italic font-normal text-brand-300">save money</span></>} sub="The most common combinations, priced lower than the services bought separately." />
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {COMBOS.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.07}>
              <div className={`relative flex h-full flex-col p-7 sm:p-9 ${c.popular ? "card-brand" : "card-xl"}`}>
                {c.popular && (
                  <span className="absolute -top-3 left-8 rounded-full bg-bone px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink">
                    Most popular
                  </span>
                )}
                <h3 className="display text-2xl font-black tracking-[-0.035em]">{c.name}</h3>
                <div className="mt-4 flex items-baseline gap-1.5 lg:max-[1060px]:gap-0.5">
                  <span className="display text-4xl font-black tracking-[-0.045em] sm:text-5xl">{inr(c.price)}</span>
                  <span className={`text-xs font-semibold ${c.popular ? "text-white/80" : "text-dust"}`}>/month</span>
                </div>
                <p className={`mt-2 text-xs font-bold ${c.popular ? "text-white" : "text-mint"}`}>{c.save}</p>
                <p className={`mt-4 text-sm leading-6 ${c.popular ? "text-white/85" : "text-ash"}`}>{c.desc}</p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {c.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2.5 text-xs font-semibold leading-5 ${c.popular ? "text-white" : "text-ash"}`}>
                      <Icon name="check" className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${c.popular ? "text-white" : "text-mint"}`} /> {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openQuote({ service: c.name, plan: `${c.name} (${inr(c.price)}/month)` })}
                  className={`btn-pill mt-8 h-13 w-full text-sm ${c.popular ? "bg-ink text-bone" : "border border-white/15 bg-white/[0.04] text-bone hover:bg-white/10"}`}
                >
                  Choose {c.name}
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Service packages */}
      <section className="border-y border-white/10 bg-coal py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <Reveal>
            <SectionHead eyebrow="Every service" title={<>All packages, <span className="serif-italic font-normal text-brand-300">side by side</span></>} />
          </Reveal>
          <div className="mt-12 space-y-14">
            {SERVICES.map((s) => (
              <div key={s.slug}>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-300">{s.num} — {s.category}</p>
                    <h3 className="display mt-2 text-2xl font-black tracking-[-0.035em] text-bone sm:text-3xl">{s.name}</h3>
                  </div>
                  <Link to={`/services/${s.slug}`} className="inline-flex items-center gap-2 text-sm font-bold text-brand-300 hover:text-bone">
                    Full service details <Icon name="arrow-up-right" className="h-4 w-4" />
                  </Link>
                </div>
                <div className={`mt-6 grid gap-4 ${s.packages.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                  {s.packages.map((p) => (
                    <PackageCard key={p.name} pkg={p} serviceSlug={s.name} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Estimator */}
      <section className="mx-auto grid max-w-[1400px] gap-12 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.05fr] lg:items-center">
        <Reveal>
          <SectionHead
            eyebrow="Lead estimator"
            title={
              <>
                Sanity-check your <span className="serif-italic font-normal text-brand-300">budget</span>
              </>
            }
            sub="Move the sliders to see what a realistic funnel could produce. The numbers are illustrative, not a promise — cost per lead depends on your offer, city and competition."
          />
          <div className="mt-8 space-y-3">
            {["You pay ad spend directly to Meta or Google", "Our fee covers strategy, creative and management", "We report on cost per qualified lead, not impressions"].map((t) => (
              <p key={t} className="flex items-start gap-3 text-sm font-semibold text-ash">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-mint" /> {t}
              </p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <RoiEstimator />
        </Reveal>
      </section>

      {/* Add-ons */}
      <section className="border-y border-white/10 bg-coal py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <Reveal>
            <SectionHead eyebrow="Add-ons" title={<>Extra work, <span className="serif-italic font-normal text-brand-300">priced upfront</span></>} sub="Anything outside your plan is quoted from this list — and always approved by you first." />
          </Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ADDONS.map(([t, p]) => (
              <div key={t} className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-ink p-5">
                <span className="text-xs font-semibold leading-5 text-ash">{t}</span>
                <span className="shrink-0 font-mono text-xs font-bold text-bone">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Billing FAQs */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHead align="center" eyebrow="Billing" title={<>Payment terms &amp; <span className="serif-italic font-normal text-brand-300">refunds</span></>} />
        </Reveal>
        <Reveal className="mt-12">
          <Accordion items={billing} />
        </Reveal>
      </section>

      <CtaBand title="Want a written quotation for your exact scope?" sub="Send us your requirement. You will get deliverables, timeline and pricing in writing before anything starts." />
    </>
  );
}