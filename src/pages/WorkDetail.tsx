import { Link, useParams } from "react-router-dom";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { ContentImage, CtaBand, HeadingText, SectionHead, WorkCard } from "../components/Bits";
import { WORK, getWork } from "../data/work";
import { BRAND } from "../data/site";
import { Seo } from "../components/Seo";
import NotFound from "./NotFound";

export default function WorkDetail() {
  const { slug } = useParams();
  const w = getWork(slug);
  if (!w) return <NotFound />;

  const others = WORK.filter((x) => x.slug !== w.slug).slice(0, 3);
  const workJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${w.client} — Case Study`,
    description: w.summary,
    image: w.image,
    url: `${BRAND.site}/work/${w.slug}`,
    creator: { "@type": "Organization", name: BRAND.name, url: BRAND.site },
  };

  return (
    <>
      <Seo
        title={`${w.client} Case Study (${w.industry}) — ${BRAND.name}`}
        description={w.summary}
        keywords={`${w.client}, ${w.industry}, ${w.services.join(", ")}, Grow Karoo`}
        image={w.image}
        jsonLd={workJsonLd}
      />
      <section className="relative overflow-hidden border-b border-white/10 pt-32 pb-14 sm:pt-40 sm:pb-20">
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
          <nav className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-dust">
            <Link to="/" className="hover:text-bone">Home</Link>
            <span>/</span>
            <Link to="/work" className="hover:text-bone">Work</Link>
            <span>/</span>
            <span className="text-bone">{w.client}</span>
          </nav>

          <span className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-brand-300">
            {w.industry} · {w.duration}
          </span>
          <h1 className="hero-title mt-6 text-[clamp(2.3rem,6.6vw,5.6rem)]"><HeadingText>{w.client}</HeadingText></h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-ash sm:text-lg">{w.summary}</p>

          <div className="mt-8 flex flex-wrap gap-2">
            {w.services.map((s) => (
              <span key={s} className="rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-bone">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Image + challenge */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <Reveal>
            <div className="overflow-hidden rounded-[2.5rem] border border-white/10">
              <ContentImage slug={w.slug} src={w.image} alt={w.client} className="h-72 w-full object-cover sm:h-[420px]" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-brand-300">The challenge</p>
            <p className="mt-4 text-lg leading-8 text-bone">{w.challenge}</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {w.results.map((r) => (
                <div key={r.l} className="rounded-[1.75rem] border border-white/10 bg-coal p-5">
                  <p className="display text-2xl font-black tracking-[-0.04em] text-bone">{r.v}</p>
                  <p className="mt-1.5 text-xs font-semibold leading-5 text-ash">{r.l}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-dust">{r.note}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Approach */}
      <section className="border-y border-white/10 bg-coal py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <Reveal>
            <SectionHead eyebrow="The approach" title={<>What we actually <span className="serif-italic font-normal text-brand-300">did</span></>} />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {w.approach.map((a, i) => (
              <Reveal key={a.t} delay={(i % 3) * 0.05}>
                <div className="card-xl h-full p-7">
                  <span className="font-mono text-xs text-brand-300">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="display mt-4 text-lg font-bold text-bone">{a.t}</h3>
                  <p className="mt-3 text-sm leading-7 text-ash">{a.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables + tech */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHead eyebrow="Deliverables" title={<>What was handed over</>} />
            <ul className="mt-8 space-y-3">
              {w.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-coal p-4 text-sm font-semibold text-bone">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-mint" /> {d}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHead eyebrow="Technology" title={<>The stack used</>} />
            <div className="mt-8 flex flex-wrap gap-2">
              {w.tech.map((t) => (
                <span key={t} className="rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-ash">
                  {t}
                </span>
              ))}
            </div>
            <div className="card-brand mt-8 p-8">
              <Icon name="quote" className="h-8 w-8 text-white/60" />
              <p className="serif-italic mt-4 text-2xl leading-9 text-white">“{w.quote}”</p>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/80">— {w.quoteBy}</p>
            </div>
            <p className="mt-6 rounded-2xl border border-white/10 p-5 text-sm leading-7 text-ash">{w.next}</p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/10 bg-coal py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <Reveal>
            <SectionHead eyebrow="More work" title={<>Other case studies</>} />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((o) => (
              <WorkCard key={o.slug} work={o} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Let’s write your case study next." />
    </>
  );
}