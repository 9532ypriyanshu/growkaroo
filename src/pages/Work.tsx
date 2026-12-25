import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "../components/Icon";
import { ContentImage, SectionHead, CtaBand } from "../components/Bits";
import { Reveal } from "../components/Reveal";
import { WORK, type Work } from "../data/work";

const ACCENTS = [
  { from: "#237ff5", to: "#29c7a6" },
  { from: "#8b5cf6", to: "#ec4899" },
  { from: "#f59e0b", to: "#f97316" },
  { from: "#10b981", to: "#237ff5" },
  { from: "#ec4899", to: "#8b5cf6" },
];

function StackCard({ w, index, total }: { w: Work; index: number; total: number }) {
  const accent = ACCENTS[index % ACCENTS.length];
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "0px 0px -24px 0px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky mb-6 last:mb-0"
      style={{ top: `calc(92px + ${index * 14}px)` }}
    >
      <div
        className="overflow-hidden rounded-[2rem] border bg-[#101010] shadow-[0_32px_80px_rgba(0,0,0,0.55)]"
        style={{ borderColor: `${accent.from}59` }}
      >
        <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${accent.from}, ${accent.to})` }} />
        <div className="grid lg:min-h-[520px] lg:grid-cols-[1fr_1.1fr]">
          {/* Left: story */}
          <div className="flex flex-col p-7 sm:p-10 lg:p-12">
            <p className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-dust">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent.to }} />
              <span style={{ color: accent.to }}>{w.industry}</span>
            </p>

            <h3 className="font-cond-heavy mt-5 text-4xl font-black uppercase leading-[0.92] tracking-[-0.01em] text-bone sm:text-5xl lg:text-6xl">
              {w.client}
            </h3>
            <p className="mt-4 max-w-md text-sm leading-7 text-ash sm:text-base sm:leading-8">{w.summary}</p>

            <blockquote className="mt-6 hidden border-t border-white/10 pt-5 sm:block">
              <p className="serif-italic line-clamp-3 text-lg leading-snug text-bone/90">“{w.quote}”</p>
              <cite className="mt-2.5 block font-mono text-[10px] uppercase not-italic tracking-[0.14em] text-dust">{w.quoteBy}</cite>
            </blockquote>

            <div className="mt-auto pt-8">
              <div className="flex flex-wrap gap-2">
                {w.services.map((s) => (
                  <span key={s} className="rounded-full border border-white/12 px-3 py-1.5 text-[11px] font-semibold text-ash">
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-end justify-between gap-5 border-t border-white/10 pt-6">
                <div className="flex gap-7">
                  {w.results.slice(0, 2).map((r) => (
                    <div key={r.l}>
                      <p className="display text-xl font-black tracking-[-0.02em]" style={{ color: accent.to }}>
                        {r.v}
                      </p>
                      <p className="mt-1 max-w-[150px] text-[11px] font-semibold leading-4 text-dust">{r.l}</p>
                    </div>
                  ))}
                </div>
                <Link
                  to={`/work/${w.slug}`}
                  className="btn-pill h-12 px-6 text-sm text-white shadow-lg transition hover:-translate-y-0.5"
                  style={{ background: `linear-gradient(90deg, ${accent.from}, ${accent.to})`, boxShadow: `0 14px 34px ${accent.from}44` }}
                >
                  Read the case study <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right: project visual (desktop + phone mockups) */}
          <div className="relative flex items-center p-7 pt-0 sm:p-10 sm:pt-0 lg:p-12 lg:pl-0">
            <div className="group relative w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0a0a0a] shadow-2xl">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 h-4 min-w-0 flex-1 truncate rounded-full bg-white/[0.06] px-3 font-mono text-[9px] leading-4 text-dust">
                  {w.client}
                </span>
              </div>
              <div className="overflow-hidden">
                <ContentImage
                  slug={w.slug}
                  src={w.image}
                  alt={`${w.client} — project website`}
                  loading="lazy"
                  className="h-56 w-full object-cover object-top transition duration-700 group-hover:scale-[1.04] sm:h-72 lg:h-[380px]"
                />
              </div>
            </div>
            <div className="absolute -bottom-1 right-3 hidden w-32 rotate-2 rounded-[1.4rem] border border-white/20 bg-[#0a0a0a] p-1.5 shadow-2xl sm:block lg:right-6 lg:w-40">
              <ContentImage slug={w.slug} src={w.image} alt="" aria-hidden="true" loading="lazy" className="h-44 w-full rounded-[1.1rem] object-cover object-top lg:h-56" />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Work() {
  const industries = ["All", ...Array.from(new Set(WORK.map((w) => w.industry)))];
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? WORK : WORK.filter((w) => w.industry === filter);

  return (
    <>
      {/* Header — reference style: eyebrow rule, huge condensed title, sub on the right */}
      <section className="relative overflow-hidden border-b border-white/10 pt-32 pb-12 sm:pt-40 sm:pb-16">
        <div className="grain absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -top-32 right-[12%] h-80 w-80 rounded-full bg-brand/15 blur-[120px]" />
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-dust"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-mint" />
            Case studies
            <span className="h-px flex-1 bg-white/15" />
          </motion.p>

          <div className="mt-7 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-cond-heavy text-[clamp(2.9rem,8vw,7rem)] font-black uppercase leading-[0.9] tracking-[-0.01em] text-bone"
            >
              Case studies,{" "}
              <br />
              <span className="serif-italic font-normal lowercase tracking-normal text-brand-300">not slogans</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="max-w-sm text-sm leading-7 text-ash sm:text-base lg:pb-2 lg:text-right"
            >
              Every project explains the challenge, the approach, the deliverables, the technology and the outcomes reported by the client.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Stacked case-study cards */}
      <section className="relative mx-auto max-w-[1400px] px-4 py-14 sm:px-8 sm:py-20">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2 sm:flex-wrap">
          {industries.map((i) => (
            <button
              key={i}
              onClick={() => setFilter(i)}
              className={`shrink-0 rounded-full px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                filter === i ? "bg-gradient-to-r from-[#237ff5] to-[#29c7a6] text-white shadow-lg shadow-brand/25" : "border border-white/12 bg-[#141414] text-dust hover:border-white/25 hover:text-bone"
              }`}
            >
              {i}
            </button>
          ))}
        </div>

        <div className="mt-10">
          {list.map((w, i) => (
            <StackCard key={w.slug} w={w} index={i} total={list.length} />
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-coal py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <Reveal>
            <SectionHead eyebrow="How we report" title={<>What you get at the end of every month</>} />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Work completed", "A plain-language list of what was actually done."],
              ["Numbers that moved", "Enquiries, cost per lead, rankings, reach — whatever the service promises."],
              ["What failed", "Honest notes on tests that did not work, and why."],
              ["Next actions", "What we recommend doing next, with priorities."],
            ].map(([t, d]) => (
              <div key={t} className="card-xl p-7">
                <h3 className="display text-lg font-bold text-bone">{t}</h3>
                <p className="mt-3 text-sm leading-6 text-ash">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Want a case study like these for your business?" />
    </>
  );
}
