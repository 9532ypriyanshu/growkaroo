import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { PageHero, Accordion, CtaBand } from "../components/Bits";
import { FAQS, FAQ_CATEGORIES } from "../data/faq";

export default function Faq() {
  const [cat, setCat] = useState("General");
  const list = FAQS.filter((f) => f.cat === cat);

  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title={
          <>
            {FAQS.length} answers, <span className="serif-italic font-normal text-brand-300">in plain language</span>
          </>
        }
        sub="Everything clients usually ask before starting — pricing, timelines, ownership, reporting and what we do not guarantee."
        chips={FAQ_CATEGORIES}
      />

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
          <div className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
            {FAQ_CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`shrink-0 rounded-full px-5 py-3 text-left font-mono text-[11px] font-semibold uppercase tracking-wider transition lg:w-full lg:rounded-2xl ${
                  cat === c ? "bg-brand text-white" : "border border-white/12 text-dust hover:text-bone"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div>
            <h2 className="display text-2xl font-black tracking-[-0.035em] text-bone sm:text-3xl">{cat}</h2>
            <Reveal className="mt-6">
              <Accordion key={cat} items={list} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand title="Still have a question?" sub="Message us on WhatsApp — you will get a direct answer from the people who would do the work." />
    </>
  );
}