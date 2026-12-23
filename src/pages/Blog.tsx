import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { Icon } from "../components/Icon";
import { CtaBand } from "../components/Bits";
import { POSTS } from "../data/posts";

const CAT_META: Record<string, { color: string; from: string; to: string; icon: string }> = {
  Website: { color: "#237ff5", from: "#237ff5", to: "#29c7a6", icon: "layout-template" },
  SEO: { color: "#29c7a6", from: "#29c7a6", to: "#237ff5", icon: "search" },
  WhatsApp: { color: "#25d366", from: "#25d366", to: "#29c7a6", icon: "message-circle" },
  Ads: { color: "#f59e0b", from: "#f59e0b", to: "#f97316", icon: "megaphone" },
  Strategy: { color: "#8b5cf6", from: "#8b5cf6", to: "#ec4899", icon: "compass" },
};
const catMeta = (c: string) => CAT_META[c] ?? CAT_META.Strategy;

const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function Blog() {
  const cats = ["All", ...Array.from(new Set(POSTS.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const reduce = useReducedMotion();
  const list = cat === "All" ? POSTS : POSTS.filter((p) => p.category === cat);
  const drift = reduce ? undefined : { x: [0, 18, 0], y: [0, -14, 0] };

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 pb-16 pt-32 sm:pb-24 sm:pt-40">
        <div className="grain absolute inset-0 opacity-60" />
        <motion.div
          animate={drift}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-32 left-[10%] h-80 w-80 rounded-full bg-brand/20 blur-[110px]"
        />
        <motion.div
          animate={drift}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
          className="pointer-events-none absolute right-[8%] top-10 h-72 w-72 rounded-full bg-mint/15 blur-[110px]"
        />
        <motion.div
          animate={drift}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2.4 }}
          className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-64 rounded-full bg-[#8b5cf6]/15 blur-[110px]"
        />

        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2"
          >
            <span className="live-dot h-2 w-2 rounded-full bg-mint" />
            <span className="eyebrow text-bone">Blog &amp; guides</span>
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="hero-title mt-6 max-w-5xl text-[clamp(2.4rem,7vw,6.2rem)]"
          >
            Practical guides,{" "}
            <span className="serif-italic bg-gradient-to-r from-brand-300 via-[#6db6ff] to-mint bg-clip-text font-normal text-transparent">no fluff</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-7 max-w-3xl text-base leading-8 text-ash sm:text-lg"
          >
            Written for business owners, not developers. Every guide is free, jargon-free and updated for Indian businesses — 2027 planning
            estimates are clearly marked where prices are involved, and nothing unconfirmed is presented as fact.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-7 flex flex-wrap gap-2"
          >
            {["Website", "SEO", "WhatsApp", "Ads", "Strategy"].map((c) => (
              <span
                key={c}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-ash"
              >
                <span className="h-2 w-2 rounded-full" style={{ background: catMeta(c).color }} />
                {c}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2 sm:flex-wrap">
          {cats.map((c) => {
            const active = cat === c;
            const meta = c === "All" ? { from: "#237ff5", to: "#29c7a6" } : catMeta(c);
            return (
              <button
                key={c}
                onClick={() => setCat(c)}
                style={active ? { background: `linear-gradient(90deg, ${meta.from}, ${meta.to})` } : undefined}
                className={`shrink-0 rounded-full px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white transition ${
                  active ? "shadow-lg shadow-brand/25" : "border border-white/12 !text-dust hover:!text-bone"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={cat}
            variants={gridVariants}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, y: -12, transition: { duration: 0.18 } }}
            className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {list.map((p) => {
              const meta = catMeta(p.category);
              return (
                <motion.div key={p.slug} variants={cardVariants}>
                  <Link
                    to={`/blog/${p.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-coal p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_24px_55px_rgba(0,0,0,0.45)] sm:p-9"
                  >
                    <span className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${meta.from}, ${meta.to})` }} />
                    <span
                      className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                      style={{ background: meta.color }}
                    />
                    <div className="relative flex items-center gap-3">
                      <span
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white shadow-lg transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                        style={{ background: `linear-gradient(135deg, ${meta.from}, ${meta.to})`, boxShadow: `0 10px 26px ${meta.from}55` }}
                      >
                        <Icon name={meta.icon} className="h-5 w-5" />
                      </span>
                      <span
                        className="rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider"
                        style={{ borderColor: `${meta.color}66`, color: meta.color }}
                      >
                        {p.category}
                      </span>
                      <span className="ml-auto font-mono text-[11px] text-dust">{p.read}</span>
                    </div>
                    <h2 className="display relative mt-6 text-2xl font-black leading-tight tracking-[-0.035em] text-bone">{p.title}</h2>
                    <p className="relative mt-4 line-clamp-3 flex-1 text-sm leading-7 text-ash">{p.excerpt}</p>
                    <div className="relative mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-dust">{p.date}</span>
                      <span className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: meta.color }}>
                        Read <Icon name="arrow-up-right" className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </section>

      <CtaBand title="Have a question these guides do not answer?" sub="Message us on WhatsApp — we answer practical questions without pushing a package." />
    </>
  );
}
