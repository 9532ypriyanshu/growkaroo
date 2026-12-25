import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { Reveal } from "../components/Reveal";
import { SectionHead, CtaBand } from "../components/Bits";
import { TechCanvas } from "../components/TechCanvas";
import { TechGlyph } from "../components/TechGlyph";
import { TOOLS } from "../data/tools";

const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: "easeOut" } },
};

export default function Tech() {
  const [active, setActive] = useState("Front-end Development");
  const reduce = useReducedMotion();
  const items = TOOLS.find((c) => c.cat === active)?.items ?? TOOLS[0].items;

  return (
    <>
      {/* ---------------- Tools & Technology — Three.js 3D section ---------------- */}
      <section className="relative overflow-hidden border-b border-white/10">
        <TechCanvas />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-ink/55 via-ink/10 to-ink" />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-ink/60 via-transparent to-ink/60" />

        <div className="relative z-10 mx-auto max-w-[1400px] px-4 pb-20 pt-32 text-center sm:px-8 sm:pt-40">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold tracking-[0.18em] text-white shadow-lg shadow-brand/30"
            style={{ background: "linear-gradient(90deg,#237ff5,#29c7a6)" }}
          >
            TOOLS &amp; TECHNOLOGIES
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.2, 0.7, 0.2, 1] }}
            className="hero-title mx-auto mt-7 text-[clamp(2.6rem,7vw,6.2rem)]"
          >
            The stack we{" "}
            <br />
            <span className="serif-italic font-normal text-brand-300">actually use</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-8 text-ash sm:text-lg"
          >
            We pick tools based on your budget and goals — not on what is fashionable. Everything below is used in real client projects.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-7 flex flex-wrap justify-center gap-2"
          >
            {["No vendor lock-in", "Open standards", "Source files & accounts stay yours"].map((c) => (
              <span key={c} className="rounded-full border border-white/15 bg-ink/60 px-4 py-2 text-xs font-semibold text-ash backdrop-blur">
                {c}
              </span>
            ))}
          </motion.div>

          {/* Category tabs */}
          <div className="no-scrollbar mx-auto mt-12 flex max-w-5xl gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center">
            {TOOLS.map((c) => (
              <button
                key={c.cat}
                onClick={() => setActive(c.cat)}
                className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                  active === c.cat
                    ? "border border-transparent bg-brand text-white shadow-lg shadow-brand/30"
                    : "border border-white/15 bg-ink/60 text-ash backdrop-blur hover:border-white/35 hover:text-bone"
                }`}
              >
                {c.cat}
              </button>
            ))}
          </div>

          {/* Tools panel */}
          <div className="mx-auto mt-8 max-w-6xl rounded-[2rem] border border-white/12 bg-ink/55 p-6 backdrop-blur-md sm:p-10">
            <h2 className="text-center text-sm font-bold uppercase tracking-[0.22em] text-bone sm:text-base">{active}</h2>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                variants={gridVariants}
                initial={import.meta.env.SSR ? false : "hidden"}
                animate="show"
                exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }}
                className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
              >
                {items.map(([name, desc], i) => (
                  <motion.div
                    key={name}
                    variants={cardVariants}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-coal/85 p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/70 hover:shadow-[0_18px_45px_rgba(35,127,245,0.28)]"
                  >
                    <span className="pointer-events-none absolute -top-12 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-brand/25 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                    <motion.div
                      animate={reduce ? undefined : { y: [0, -5, 0] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: (i % 4) * 0.18 }}
                      className="relative flex justify-center"
                    >
                      <div className="transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110">
                        <TechGlyph name={name} />
                      </div>
                    </motion.div>
                    <h3 className="display relative mt-5 text-base font-bold text-bone">{name}</h3>
                    <p className="relative mx-auto mt-2 line-clamp-3 max-w-[230px] text-xs leading-5 text-ash">{desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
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
