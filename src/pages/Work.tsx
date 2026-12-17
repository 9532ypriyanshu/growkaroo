import { useState } from "react";
import { PageHero, SectionHead, WorkCard, CtaBand } from "../components/Bits";
import { Reveal } from "../components/Reveal";
import { WORK } from "../data/work";

export default function Work() {
  const industries = ["All", ...Array.from(new Set(WORK.map((w) => w.industry)))];
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? WORK : WORK.filter((w) => w.industry === filter);

  return (
    <>
      <PageHero
        eyebrow="Our work"
        title={
          <>
            Case studies, <span className="serif-italic font-normal text-brand-300">not slogans</span>
          </>
        }
        sub="Every project below explains the challenge, the approach, the deliverables, the technology and the outcomes reported by the client."
        chips={["Home services", "Healthcare", "Finance", "Education"]}
      />

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
          {industries.map((i) => (
            <button
              key={i}
              onClick={() => setFilter(i)}
              className={`shrink-0 rounded-full px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                filter === i ? "bg-brand text-white" : "border border-white/12 text-dust hover:text-bone"
              }`}
            >
              {i}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {list.map((w, i) => (
            <Reveal key={w.slug} delay={(i % 2) * 0.07}>
              <WorkCard work={w} />
            </Reveal>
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