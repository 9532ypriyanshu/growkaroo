import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { PageHero, CtaBand } from "../components/Bits";
import { POSTS } from "../data/posts";

export default function Blog() {
  const cats = ["All", ...Array.from(new Set(POSTS.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? POSTS : POSTS.filter((p) => p.category === cat);

  return (
    <>
      <PageHero
        eyebrow="Blog & guides"
        title={
          <>
            Practical guides, <span className="serif-italic font-normal text-brand-300">no fluff</span>
          </>
        }
        sub="Written for business owners, not developers. Every guide is free, jargon-free and updated for Indian businesses."
        chips={["Website", "SEO", "WhatsApp", "Ads", "Strategy"]}
      />

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
          {cats.map((c) => (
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

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.06}>
              <Link to={`/blog/${p.slug}`} className="group card-xl flex h-full flex-col p-7 transition duration-500 hover:-translate-y-1.5 hover:border-white/25 sm:p-9">
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-white/12 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-brand-300">{p.category}</span>
                  <span className="font-mono text-[11px] text-dust">{p.read}</span>
                </div>
                <h2 className="display mt-6 text-2xl font-black leading-tight tracking-[-0.035em] text-bone">{p.title}</h2>
                <p className="mt-4 flex-1 text-sm leading-7 text-ash">{p.excerpt}</p>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-dust">{p.date}</span>
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-brand-300">
                    Read <Icon name="arrow-up-right" className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand title="Have a question these guides do not answer?" sub="Message us on WhatsApp — we answer practical questions without pushing a package." />
    </>
  );
}