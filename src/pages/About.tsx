import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { PageHero, SectionHead, CtaBand } from "../components/Bits";
import { TEAM, INDUSTRIES, COMPARISON, STORY, MISSION } from "../data/company";
import { VALUES, PROMISES, LOCATION } from "../data/site";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Grow Karoo"
        title={
          <>
            A digital team built around <span className="serif-italic font-normal text-brand-300">business outcomes</span>
          </>
        }
        sub="We started with a simple observation: small and mid-sized Indian businesses were being sold either expensive enterprise packages or cheap template websites — and neither was built around enquiries."
        chips={["Remote-first, pan-India", "8 specialists", "Plain-language communication", "Written scope always"]}
        actions={
          <>
            <Link to="/contact" className="btn-pill h-14 bg-brand px-7 text-sm text-white hover:bg-brand-600">
              Talk to us <Icon name="arrow-up-right" className="h-4 w-4" />
            </Link>
            <Link to="/work" className="btn-pill h-14 border border-white/15 px-7 text-sm text-bone hover:bg-white/10">
              See our work
            </Link>
          </>
        }
      />

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <Reveal>
            <SectionHead eyebrow="Our story" title={<>Small team. <span className="serif-italic font-normal text-brand-300">Direct access.</span></>} />
            <div className="mt-6 space-y-5">
              {STORY.map((p, i) => (
                <p key={i} className="text-base leading-8 text-ash">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {VALUES.map((v) => (
                <div key={v.t} className="rounded-[1.75rem] border border-white/10 bg-coal p-6">
                  <p className="display text-xl font-black tracking-[-0.03em] text-bone">{v.t}</p>
                  <p className="mt-2 text-xs font-semibold leading-5 text-dust">{v.d}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5">
            <div className="overflow-hidden rounded-[2.5rem] border border-white/10">
              <img src="/growkaroooo/public/team.jpeg" alt="Grow Karoo team at work" loading="lazy" className="h-72 w-full object-cover grayscale sm:h-96" />
            </div>
            <div className="card-brand p-8">
              <p className="eyebrow text-white/80">Our mission</p>
              <p className="mt-4 text-lg font-bold leading-8 text-white">{MISSION}</p>
            </div>
            <div className="card-xl p-8">
              <p className="eyebrow text-brand-300">Our promise</p>
              <ul className="mt-5 space-y-3">
                {PROMISES.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm font-semibold text-bone">
                    <Icon name="check-circle-2" className="mt-0.5 h-4 w-4 shrink-0 text-mint" /> {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/10 bg-coal py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <Reveal>
            <SectionHead eyebrow="The team" title={<>Who does the <span className="serif-italic font-normal text-brand-300">work</span></>} sub="Eight roles, one team. Depending on your plan, you work with two to five of them." />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((t, i) => (
              <Reveal key={t.role} delay={(i % 4) * 0.05}>
                <div className="card-xl h-full p-7">
                  <span className="grid h-13 w-13 place-items-center rounded-full border border-white/12 text-brand-300">
                    <Icon name={t.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="display mt-5 text-lg font-black leading-tight tracking-[-0.03em] text-bone">{t.role}</h3>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-brand-300">{t.exp}</p>
                  <p className="mt-3 text-sm leading-6 text-ash">{t.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHead eyebrow="Why us" title={<>How we compare to the <span className="serif-italic font-normal text-brand-300">alternatives</span></>} sub="We are not the cheapest and not the most expensive. Here is an honest comparison." />
        </Reveal>
        <Reveal className="mt-10">
          <div className="overflow-x-auto rounded-[2rem] border border-white/10">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  {COMPARISON.head.map((h, i) => (
                    <th key={h} className={`px-6 py-4 font-mono text-[11px] uppercase tracking-[0.14em] ${i === 1 ? "text-brand-300" : "text-dust"}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON.rows.map((r) => (
                  <tr key={r[0]} className="border-b border-white/5 last:border-0">
                    {r.map((c, i) => (
                      <td key={i} className={`px-6 py-4 text-sm ${i === 0 ? "font-bold text-bone" : i === 1 ? "font-semibold text-brand-300" : "text-ash"}`}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <section className="border-t border-white/10 bg-coal py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <Reveal>
            <SectionHead eyebrow="Industries" title={<>Industries we have <span className="serif-italic font-normal text-brand-300">supported</span></>} />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((i) => (
              <div key={i.name} className="card-xl p-7">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-white/12 text-brand-300">
                  <Icon name={i.icon} className="h-5 w-5" />
                </span>
                <h3 className="display mt-5 text-xl font-black tracking-[-0.03em] text-bone">{i.name}</h3>
                <p className="mt-2 text-sm leading-6 text-ash">{i.desc}</p>
              </div>
            ))}
          </div>

          <div className="card-bone mt-10 flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-12">
            <div>
              <p className="eyebrow text-ink/60">Where we work</p>
              <h3 className="section-title mt-3 text-3xl sm:text-4xl">{LOCATION.short}</h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-ink/70">{LOCATION.note}</p>
            </div>
            <Link to="/careers" className="btn-pill h-14 shrink-0 bg-ink px-8 text-sm text-bone">
              We are hiring <Icon name="arrow-up-right" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand title="Let’s talk about your business" sub="A 30-minute call is enough to tell you what is realistic, what it would cost and what we would do first." />
    </>
  );
}