import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { SectionHead, ServiceCard, CtaBand } from "../components/Bits";
import { ServiceFinder } from "../components/ServiceFinder";
import { MARKETING_AREAS } from "../data/marketingAreas";
import { SERVICES, SERVICE_CATEGORIES } from "../data/services";
import { inr, wa } from "../lib/format";

export default function Services() {
  const [cat, setCat] = useState<string>("All");
  const list = cat === "All" ? SERVICES : SERVICES.filter((s) => s.category === cat);

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 pb-16 pt-32 sm:pb-20 sm:pt-40">
        <div className="grain absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[640px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]" />
        <div className="relative mx-auto max-w-[1400px] px-4 text-center sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2">
            <span className="live-dot h-2 w-2 rounded-full bg-mint" />
            <span className="eyebrow text-bone">Services</span>
          </span>
          <h1 className="hero-title mx-auto mt-6 max-w-4xl text-[clamp(2.4rem,6.5vw,5.4rem)]">
            Grow Your Business With <span className="heading-accent">Expert-Led Digital Services</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-ash sm:text-lg">
            Ten connected services under one roof. Open any service for the full breakdown — deliverables, process, tools, KPIs, packages and FAQs.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="#finder" className="btn-pill h-14 bg-brand px-7 text-sm text-white hover:bg-brand-600">
              Take the service finder <Icon name="arrow-right" className="h-4 w-4" />
            </a>
            <a
              href={wa("Hi Grow Karoo, I want help choosing the right service.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill h-14 border border-white/15 px-7 text-sm text-bone hover:bg-white/10"
            >
              <Icon name="message-circle" className="h-4 w-4 text-whatsapp" /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2 sm:justify-center">
          {SERVICE_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`shrink-0 rounded-full px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                cat === c ? "bg-brand text-white" : "border border-white/12 text-dust hover:text-bone"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.05}>
              <ServiceCard service={s} index={i} />
            </Reveal>
          ))}
        </div>
        <nav id="locations" aria-labelledby="locations-title" className="mt-12 border-t border-white/10 pt-10">
          <h2 id="locations-title" className="display">Digital marketing by location</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {MARKETING_AREAS.map((area) => (
              <Link key={area.path} to={area.path} className="btn-pill min-h-11 border border-white/15 px-4 text-sm text-bone hover:border-brand hover:bg-brand/10">
                {area.name} <Icon name="arrow-up-right" className="h-4 w-4 text-brand-300" />
              </Link>
            ))}
          </div>
        </nav>
      </section>

      {/* Quick comparison table */}
      <section className="border-y border-white/10 bg-coal py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <Reveal>
            <SectionHead eyebrow="At a glance" title={<>Starting prices &amp; timelines</>} sub="Every engagement is confirmed with a written scope after a discovery call." />
          </Reveal>
          <Reveal className="mt-10">
            <div className="overflow-x-auto rounded-[2rem] border border-white/10">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03]">
                    {["Service", "Starting at", "Timeline", ""].map((h) => (
                      <th key={h} className="px-6 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-dust">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SERVICES.map((s) => (
                    <tr key={s.slug} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
                      <td className="px-6 py-4">
                        <span className="flex items-center gap-3 text-sm font-bold text-bone">
                          <Icon name={s.icon} className="h-4 w-4 text-brand-300" /> {s.name}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-ash">
                        <strong className="display text-base font-black text-bone">{inr(s.startingAt)}</strong> {s.priceUnit}
                      </td>
                      <td className="px-6 py-4 text-sm text-ash">{s.timeline}</td>
                      <td className="px-6 py-4 text-right">
                        <Link to={`/services/${s.slug}`} className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-300 hover:text-bone">
                          Details <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Finder */}
      <section id="finder" className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHead
            align="center"
            eyebrow="60-second service finder"
            title={
              <>
                Not sure where to <span className="serif-italic font-normal text-brand-300">start?</span>
              </>
            }
            sub="Answer four questions and get a recommended stack with realistic pricing. No email required."
          />
        </Reveal>
        <Reveal className="mx-auto mt-12 max-w-3xl">
          <ServiceFinder />
        </Reveal>
      </section>

      <CtaBand title="Tell us what you need — we will tell you what is realistic." />
    </>
  );
}