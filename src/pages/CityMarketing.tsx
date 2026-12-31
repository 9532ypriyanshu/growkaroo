import { Link } from "react-router-dom";
import { PageHero, SectionHead } from "../components/Bits";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import type { MarketingArea } from "../data/marketingAreas";
import { getService } from "../data/services";
import { LOCATION } from "../data/site";
import { wa } from "../lib/format";

export default function CityMarketing({ area }: { area: MarketingArea }) {
  return (
    <>
      <PageHero
        eyebrow={`${LOCATION.region} · Remote services`}
        title={<>Digital marketing <span className="heading-accent">in {area.name}</span></>}
        sub={area.intro}
        actions={
          <>
            <Link to="/contact#book-call" className="btn-pill h-14 bg-brand px-7 text-sm text-white hover:bg-brand-600">
              Book a free call <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
            <a
              href={wa(`Hi Grow Karoo, I’d like to discuss digital marketing for my business in ${area.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill h-14 border border-white/15 px-7 text-sm text-bone hover:bg-white/10"
            >
              <Icon name="message-circle" className="h-4 w-4 text-whatsapp" /> Chat on WhatsApp
            </a>
          </>
        }
      />

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHead eyebrow="Local campaign example" title={area.example} />
        </Reveal>
        {area.localities && area.localities.length > 0 && (
          <Reveal delay={0.05} className="mt-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-dust">
              Key localities &amp; corridors covered
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {area.localities.map((loc) => (
                <span
                  key={loc}
                  className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-bone"
                >
                  {loc}
                </span>
              ))}
            </div>
          </Reveal>
        )}
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {area.services.map(([slug, action]) => {
            const service = getService(slug)!;
            return (
              <Link key={slug} to={`/services/${slug}`} className="group card-xl p-7 transition hover:border-brand sm:p-9">
                <span className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-brand/10 text-brand-300">
                    <Icon name={service.icon} />
                  </span>
                  <Icon name="arrow-up-right" className="h-5 w-5 text-ash transition group-hover:text-brand-300" />
                </span>
                <h3 className="mt-6">{slug === "seo" ? "Local SEO" : service.shortName}</h3>{" "}
                <p className="mt-3 text-sm leading-7 text-ash sm:text-base">{action}</p>{" "}
              </Link>
            );
          })}
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-8 border-t border-white/10 pt-12">
          <div className="max-w-3xl">
            <h2 className="display">{area.question}</h2>{" "}
            <p className="mt-4 leading-7 text-ash">{area.answer}</p>
          </div>
          <div className="flex flex-col items-start gap-5 text-sm font-bold text-brand-300">
            <Link to="/services/digital-marketing" className="inline-flex items-center gap-2 hover:text-bone">
              Digital marketing plans <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
            <Link to="/services#locations" className="inline-flex items-center gap-2 hover:text-bone">
              Explore other locations <Icon name="map-pin" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
