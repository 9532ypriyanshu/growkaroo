import { Link, useParams } from "react-router-dom";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { Accordion, CtaBand, PackageCard, SectionHead, WorkCard } from "../components/Bits";
import { getService, SERVICES } from "../data/services";
import { WORK } from "../data/work";
import { PHONE_DISPLAY, inr, wa } from "../lib/format";
import { BRAND } from "../data/site";
import { useQuote } from "../components/QuoteContext";
import { ServiceAnimation } from "../components/ServiceAnimation";
import { LOCATION_LINE, Seo, TARGET_LOCATIONS } from "../components/Seo";
import NotFound from "./NotFound";

export default function ServiceDetail() {
  const { slug } = useParams();
  const s = getService(slug);
  const { openQuote } = useQuote();

  if (!s) return <NotFound />;

  const related = WORK.filter((w) => s.work.includes(w.slug));
  const others = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 4);
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.summary,
    url: `${BRAND.site}/services/${s.slug}`,
    provider: {
      "@type": "ProfessionalService",
      name: BRAND.name,
      url: BRAND.site,
      telephone: "+91-95326-82449",
    },
    areaServed: TARGET_LOCATIONS.map((city) => ({
      "@type": "City",
      name: `${city}, Uttar Pradesh, India`,
    })),
  };

  return (
    <>
      <Seo
        title={`${s.name} in Lalganj, Raebareli, Lucknow, Kanpur & Prayagraj — ${BRAND.name}`}
        description={`${s.name} by ${BRAND.name} — ${s.summary} Available in ${LOCATION_LINE}.`}
        keywords={TARGET_LOCATIONS.map((loc) => `${s.name} ${loc}`).join(", ")}
        jsonLd={serviceJsonLd}
      />
      {/* Top strip — Grow Karoo brand gradient (reference: orange strip, re-themed) */}
      <div className="mt-[76px] flex items-center justify-center gap-2 bg-gradient-to-r from-[#0961d8] via-[#237ff5] to-[#29c7a6] px-4 py-2.5 text-center text-[11px] font-bold text-white sm:text-xs">
        <Icon name="zap" className="h-3.5 w-3.5 shrink-0" />
        Free consultation — written scope, timeline &amp; honest pricing before any work starts
      </div>

      {/* Hero — reference-style centered hero on Grow Karoo blue, fading to black */}
      <section
        className="relative overflow-hidden border-b border-white/10"
        style={{
          background:
            "radial-gradient(ellipse 85% 620px at 50% -80px, rgba(35,127,245,0.5), rgba(35,127,245,0) 65%), linear-gradient(180deg,#07265c 0%,#050505 82%)",
        }}
      >
        <div className="grain absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-[1400px] px-4 pt-12 sm:px-8 sm:pt-16">
          <nav className="mb-8 flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
            <Link to="/" className="hover:text-bone">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-bone">Services</Link>
            <span>/</span>
            <span className="text-bone">{s.shortName}</span>
          </nav>

          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-1.5 text-xs font-bold text-white shadow-lg shadow-brand/30">
              <Icon name={s.icon} className="h-3.5 w-3.5" />
              {s.num} — {s.category}
            </span>
            <h1 className="hero-title mx-auto mt-6 max-w-5xl text-[clamp(2.6rem,7.5vw,6.4rem)] text-white">{s.name}</h1>
            <p className="mx-auto mt-6 max-w-3xl text-xl font-bold leading-snug text-bone sm:text-2xl">{s.tagline}</p>

            <div className="mx-auto mt-8 max-w-3xl text-left">
              <ServiceAnimation slug={s.slug} />
            </div>

            <p className="mx-auto mt-8 line-clamp-3 max-w-2xl text-sm leading-7 text-white/70">{s.summary}</p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <button onClick={() => openQuote({ service: s.name })} className="btn-pill h-14 bg-brand px-8 text-sm text-white shadow-lg shadow-brand/30 hover:bg-brand-600">
                Get a quote for this service <Icon name="arrow-right" className="h-4 w-4" />
              </button>
              <span className="hidden text-xs font-semibold text-white/50 sm:inline">or</span>
              <a
                href={wa(`Hi Grow Karoo, I want to discuss ${s.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill h-14 border border-white/25 px-8 text-sm text-bone hover:bg-white/10"
              >
                <Icon name="message-circle" className="h-4 w-4 text-whatsapp" /> Chat on WhatsApp
              </a>
            </div>
            <p className="mt-4 text-xs text-white/50">
              Or message on WhatsApp — {PHONE_DISPLAY} · typical reply {BRAND.responseTime}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-white/70">
              <span className="flex items-center gap-1.5">
                <Icon name="badge-check" className="h-4 w-4 text-mint" />
                <strong className="text-bone">
                  {inr(s.startingAt)}
                  {s.priceUnit.startsWith("/") ? s.priceUnit : ` ${s.priceUnit}`}
                </strong>
                starting price
              </span>
              <span className="text-white/30">•</span>
              <span>
                <strong className="text-bone">{s.timeline}</strong> typical timeline
              </span>
              <span className="text-white/30">•</span>
              <span>
                <strong className="text-bone">{s.packages.length} packages</strong> in {s.category.toLowerCase()}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {s.idealFor.map((i) => (
                <span key={i} className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80">
                  {i}
                </span>
              ))}
            </div>
          </div>

          {s.image && (
            <div className="relative mx-auto mt-10 max-w-5xl">
              <div className="relative overflow-hidden rounded-t-[2rem] border border-b-0 border-white/15 bg-gradient-to-br from-brand/30 via-coal to-graphite">
                <span className="absolute inset-0 grid place-items-center text-brand-300/40">
                  <Icon name={s.icon} className="h-20 w-20" />
                </span>
                <img
                  src={s.image}
                  alt={s.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="relative h-60 w-full object-cover sm:h-[380px]"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal>
            <SectionHead eyebrow="Why it matters" title={<>What this service actually <span className="serif-italic font-normal text-brand-300">does for you</span></>} />
          </Reveal>
          <Reveal delay={0.1} className="space-y-5">
            {s.intro.map((p, i) => (
              <p key={i} className="text-base leading-8 text-ash first:text-lg first:text-bone">
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Problems */}
      <section className="border-y border-white/10 bg-coal py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <Reveal>
            <SectionHead eyebrow="The problems we solve" title={<>What usually goes <span className="serif-italic font-normal text-brand-300">wrong</span></>} />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {s.problems.map((p, i) => (
              <Reveal key={p.p} delay={(i % 3) * 0.05}>
                <div className="card-xl h-full p-7">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-brand-300">
                    <Icon name="x" className="h-4 w-4" />
                  </span>
                  <h3 className="display mt-5 text-lg font-bold leading-snug text-bone">{p.p}</h3>
                  <p className="mt-3 border-t border-white/10 pt-4 text-sm leading-7 text-ash">
                    <span className="mr-2 font-mono text-[10px] uppercase tracking-wider text-mint">Fix</span>
                    {p.s}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHead eyebrow="Deliverables" title={<>Everything that is <span className="serif-italic font-normal text-brand-300">included</span></>} />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.deliverables.map((d, i) => (
            <Reveal key={d.t} delay={(i % 3) * 0.04}>
              <div className="flex h-full gap-4 rounded-[1.75rem] border border-white/10 bg-coal p-6">
                <span className="font-mono text-xs text-brand-300">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-base font-bold text-bone">{d.t}</h3>
                  <p className="mt-2 text-sm leading-6 text-ash">{d.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-white/10 bg-coal py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <Reveal>
            <SectionHead eyebrow="Process" title={<>How we <span className="serif-italic font-normal text-brand-300">work</span></>} />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {s.process.map((p, i) => (
              <Reveal key={p.n} delay={(i % 4) * 0.05}>
                <div className="card-xl flex h-full flex-col p-7">
                  <div className="flex items-center justify-between">
                    <span className="display text-3xl font-black tracking-[-0.04em] text-brand">{p.n}</span>
                    <span className="rounded-full border border-white/12 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-dust">{p.dur}</span>
                  </div>
                  <h3 className="display mt-5 text-lg font-bold text-bone">{p.t}</h3>
                  <p className="mt-2 text-sm leading-6 text-ash">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tools + KPIs */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHead eyebrow="Tools" title={<>What we use</>} />
            <div className="mt-8 flex flex-wrap gap-2">
              {s.tools.map((t) => (
                <span key={t} className="rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-ash">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHead eyebrow="How we measure" title={<>The numbers that matter</>} />
            <div className="mt-8 space-y-3">
              {s.kpis.map((k) => (
                <div key={k.t} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-coal p-5">
                  <Icon name="trending-up" className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                  <div>
                    <p className="text-sm font-bold text-bone">{k.t}</p>
                    <p className="mt-1 text-xs leading-5 text-ash">{k.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Packages */}
      <section className="border-y border-white/10 bg-coal py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <Reveal>
            <SectionHead eyebrow="Packages" title={<>Transparent <span className="serif-italic font-normal text-brand-300">pricing</span></>} sub="GST extra as applicable. Exact scope is confirmed in writing after a discovery call." />
          </Reveal>
          <div className={`mt-12 grid gap-5 ${s.packages.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {s.packages.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06}>
                <PackageCard pkg={p} serviceSlug={s.name} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <div className="rounded-[2rem] border border-white/10 bg-ink p-7 sm:p-9">
              <p className="eyebrow text-dust">Popular add-ons</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {s.addons.map((a) => (
                  <div key={a.t} className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 px-4 py-3">
                    <span className="text-xs font-semibold text-ash">{a.t}</span>
                    <span className="shrink-0 font-mono text-xs font-bold text-bone">{a.p}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHead align="center" eyebrow="FAQs" title={<>Questions about <span className="serif-italic font-normal text-brand-300">{s.shortName}</span></>} />
        </Reveal>
        <Reveal className="mt-12">
          <Accordion items={s.faqs} />
        </Reveal>
      </section>

      {/* Related work */}
      {related.length > 0 && (
        <section className="border-t border-white/10 bg-coal py-16 sm:py-24">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
            <Reveal>
              <SectionHead eyebrow="Proof" title={<>Where we have done this</>} />
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {related.map((w) => (
                <WorkCard key={w.slug} work={w} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other services */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHead eyebrow="Connected services" title={<>Pairs well with</>} />
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o) => (
            <Link key={o.slug} to={`/services/${o.slug}`} className="group card-xl flex flex-col justify-between p-6 transition hover:-translate-y-1 hover:border-white/25">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/12 text-bone transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                <Icon name={o.icon} className="h-4 w-4" />
              </span>
              <div className="mt-6">
                <h3 className="display text-lg font-black tracking-[-0.03em] text-bone">{o.shortName}</h3>
                <p className="mt-2 text-xs leading-5 text-dust">{o.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand title={`Ready to start with ${s.shortName}?`} sub="Tell us your goal and current challenge. You will get a clear recommendation, a written scope and honest pricing." />
    </>
  );
}