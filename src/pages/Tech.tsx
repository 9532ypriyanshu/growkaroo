import { Reveal } from "../components/Reveal";
import { PageHero, SectionHead, CtaBand } from "../components/Bits";
import { TOOLS } from "../data/tools";

export default function Tech() {
  return (
    <>
      <PageHero
        eyebrow="Tech & tools"
        title={
          <>
            The stack we <span className="serif-italic font-normal text-brand-300">actually use</span>
          </>
        }
        sub="We pick tools based on your budget and goals — not on what is fashionable. Everything below is used in real client projects."
        chips={["No vendor lock-in", "Open standards", "Source files & accounts stay yours"]}
      />

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="space-y-6">
          {TOOLS.map((c, i) => (
            <Reveal key={c.cat} delay={(i % 3) * 0.04}>
              <div className="card-xl p-7 sm:p-9">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-brand-300">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="display text-2xl font-black tracking-[-0.035em] text-bone">{c.cat}</h2>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {c.items.map(([name, desc]) => (
                    <div key={name} className="rounded-2xl border border-white/10 bg-coal p-5">
                      <p className="text-sm font-bold text-bone">{name}</p>
                      <p className="mt-2 text-xs leading-5 text-ash">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-coal py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <Reveal>
            <SectionHead eyebrow="How we choose" title={<>Rules we follow when picking tools</>} />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Your team first", "If your staff cannot edit it, it is the wrong tool — no matter how modern."],
              ["Own your accounts", "Domain, hosting, ad accounts, code and content stay in your name."],
              ["Speed over novelty", "We use proven tools that load fast on mid-range Android phones."],
              ["Exit-friendly", "Standard code and documented setups so another developer can take over."],
            ].map(([t, d]) => (
              <div key={t} className="card-xl p-7">
                <h3 className="display text-lg font-bold text-bone">{t}</h3>
                <p className="mt-3 text-sm leading-6 text-ash">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Have a preferred stack? We can work with it." />
    </>
  );
}