import { Link } from "react-router-dom";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { HeroDashboard } from "../components/HeroDashboard";
import { HeroCanvas } from "../components/HeroCanvas";
import { SystemFlow } from "../components/SystemFlow";
import { RoiEstimator } from "../components/RoiEstimator";
import { CtaBand, Marquee, ReviewCard, SectionHead, ServiceCard, StatStrip, WorkCard, Accordion, Stars } from "../components/Bits";
import { useQuote } from "../components/QuoteContext";
import { SERVICES } from "../data/services";
import { WORK } from "../data/work";
import { REVIEWS, AVG_RATING } from "../data/reviews";
import { POSTS } from "../data/posts";
import { FAQS } from "../data/faq";
import { TOOLS } from "../data/tools";
import { COMBOS } from "../data/company";
import { LOCATION, PROCESS, STATS } from "../data/site";
import { inr, wa } from "../lib/format";

/* Hero headline: clean line-by-line masked reveal on page load.
   Each line slides up inside its own mask with a soft expo ease — no
   per-word rotation or blur, so the big display type stays crisp. */
const lineVariants: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] } },
};

const RevealLine = ({ children }: { children: ReactNode }) => (
  <span className="block overflow-hidden pb-[0.24em] -mb-[0.24em]">
    <motion.span variants={lineVariants} className="block will-change-transform">
      {children}
    </motion.span>
  </span>
);

/* One headline word. Load sequence (matching the reference video): the word
   first appears as a hollow dotted outline, then fills in white once —
   preceded by its own fillDelay, staggered word by word, never repeated.
   Later, while the selection box scans it, the same dotted-outline copy
   replaces the solid fill again (SVG text, round-cap dashed stroke). */
const HeroWord = ({
  dim,
  fillDelay,
  revealDelay,
  className = "",
  innerRef,
  children,
}: {
  dim: boolean;
  fillDelay?: number;
  revealDelay?: number;
  className?: string;
  innerRef: (el: HTMLSpanElement | null) => void;
  children: ReactNode;
}) => {
  const reduceMotion = useReducedMotion();
  const hasFill = fillDelay !== undefined && !reduceMotion;
  const [phase, setPhase] = useState(0); // 0 = waiting, 1 = dotted outline, 2 = filling white

  useEffect(() => {
    if (!hasFill) return;
    const t1 = window.setTimeout(() => setPhase(1), fillDelay * 1000);
    const t2 = window.setTimeout(() => setPhase(2), (fillDelay + 0.38) * 1000);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [hasFill, fillDelay]);

  const isSerif = className.includes("serif");
  const strokeColor = isSerif ? "var(--color-brand-300)" : "var(--color-bone)";
  const fontClassName = className
    .replace(/bg-gradient-to-r|from-brand-300|via-\[#6db6ff\]|to-mint|bg-clip-text|text-transparent/g, "")
    .trim();
  const solidOpacity = dim ? "opacity-0" : !hasFill || phase >= 2 ? "opacity-100" : "opacity-0";
  const showDots = dim || (hasFill && phase === 1);
  // White fill rises from the bottom of the glyphs to the top: a grey base
  // word sits underneath, and an identical white copy is clip-revealed
  // upward (inset top 100% -> 0%) exactly over it — one word, no duplicate.
  // Single-layer bottom-to-top white fill: the word's own text is clipped
  // to a 200%-tall white/grey gradient and the background position slides
  // it upward, so white rises from the bottom of the glyphs to the top.
  // One element only — no duplicate copy underneath to ghost or misalign.
  const solid =
    revealDelay !== undefined && !reduceMotion ? (
      // Serif phrase ("generate business.") reveals only after the main
      // heading has filled in white — a soft rise-and-fade, once.
      <motion.span
        className={className}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: revealDelay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    ) : hasFill ? (
      <motion.span
        className={`${className} bg-clip-text text-transparent`}
        style={{
          backgroundImage: "linear-gradient(to top, var(--color-bone) 50%, #4d4d4d 50%)",
          backgroundSize: "100% 200%",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
        }}
        initial={{ backgroundPosition: "0% 0%" }}
        animate={{ backgroundPosition: phase >= 2 ? "0% 100%" : "0% 0%" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    ) : (
      <span className={className}>{children}</span>
    );
  return (
    <span ref={innerRef} className="relative inline-block">
      <span className={`transition-opacity duration-300 ${solidOpacity}`}>{solid}</span>
      <svg
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible transition-opacity duration-200 ${showDots ? "opacity-100" : "opacity-0"}`}
      >
        <text
          x="0"
          y="0.8em"
          fill="none"
          style={{ stroke: strokeColor }}
          strokeWidth={2.6}
          strokeDasharray="0.1 7"
          strokeLinecap="round"
          className={fontClassName}
        >
          {children}
        </text>
      </svg>
    </span>
  );
};

const HERO_WORD_COUNT = 10;

export default function Home() {
  const { openQuote } = useQuote();
  const reduceMotion = useReducedMotion();
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [boxes, setBoxes] = useState<{ x: number; y: number; w: number; h: number }[]>([]);
  const [activeWord, setActiveWord] = useState(-1);
  const [scanStarted, setScanStarted] = useState(false);

  const measureWords = () => {
    const h1 = h1Ref.current;
    if (!h1) return;
    const hr = h1.getBoundingClientRect();
    setBoxes(
      wordRefs.current.map((el) => {
        if (!el) return { x: 0, y: 0, w: 0, h: 0 };
        const r = el.getBoundingClientRect();
        return { x: r.left - hr.left - 5, y: r.top - hr.top - 3, w: r.width + 10, h: r.height + 6 };
      })
    );
  };

  useLayoutEffect(() => {
    measureWords();
    document.fonts?.ready.then(() => measureWords()).catch(() => {});
    window.addEventListener("resize", measureWords);
    return () => window.removeEventListener("resize", measureWords);
  }, []);

  // After the line-reveal entrance settles, a dotted selection box (like a
  // design tool) starts scanning word by word across the headline.
  useEffect(() => {
    if (reduceMotion) return;
    const t = window.setTimeout(() => {
      measureWords();
      setScanStarted(true);
      // Like the reference: the selection starts at the last word and scans backwards.
      setActiveWord(HERO_WORD_COUNT - 1);
    }, 3850);
    return () => window.clearTimeout(t);
  }, [reduceMotion]);

  useEffect(() => {
    if (!scanStarted) return;
    const id = window.setInterval(() => setActiveWord((a) => (a - 1 + HERO_WORD_COUNT) % HERO_WORD_COUNT), 640);
    return () => window.clearInterval(id);
  }, [scanStarted]);

  const setWordRef = (i: number) => (el: HTMLSpanElement | null) => {
    wordRefs.current[i] = el;
  };
  const dim = (i: number) => scanStarted && activeWord === i;

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40">
        <HeroCanvas />
        <div className="grid-lines pointer-events-none absolute inset-0 z-[1] opacity-25" />
        <div className="pointer-events-none absolute -top-48 left-1/4 z-[1] h-[520px] w-[520px] rounded-full bg-brand/10 blur-[140px]" />
        {/* Soft dark veils behind the text so the headline stays crisp over the Three.js wave */}
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-ink/80 via-ink/35 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-44 bg-gradient-to-t from-ink to-transparent" />
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_.75fr] lg:gap-10">
          <div>
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2"
          >
            <span className="live-dot h-2 w-2 rounded-full bg-mint" />
            <span className="eyebrow text-bone">Full-service digital growth agency · India</span>
          </motion.span>

          <motion.h1
            ref={h1Ref}
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
            className="hero-title relative mt-7 text-[clamp(2.45rem,9.2vw,8.2rem)] lg:text-[clamp(3.2rem,6.4vw,7rem)]"
            style={{ lineHeight: 1.02 }}
          >
            <RevealLine>
              <HeroWord dim={dim(0)} fillDelay={1.55} className="font-cond-heavy" innerRef={setWordRef(0)}>We</HeroWord>{" "}
              <HeroWord dim={dim(1)} fillDelay={1.66} className="font-cond-heavy" innerRef={setWordRef(1)}>build</HeroWord>{" "}
              <HeroWord dim={dim(2)} fillDelay={1.77} className="font-cond-heavy" innerRef={setWordRef(2)}>your</HeroWord>
            </RevealLine>
            <RevealLine>
              <HeroWord dim={dim(3)} fillDelay={1.88} className="font-cond-heavy" innerRef={setWordRef(3)}>online</HeroWord>{" "}
              <HeroWord dim={dim(4)} fillDelay={1.99} className="font-cond-heavy" innerRef={setWordRef(4)}>presence</HeroWord>
            </RevealLine>
            <RevealLine>
              <HeroWord dim={dim(5)} fillDelay={2.1} className="font-cond-heavy" innerRef={setWordRef(5)}>and</HeroWord>{" "}
              <HeroWord dim={dim(6)} fillDelay={2.21} className="font-cond-heavy" innerRef={setWordRef(6)}>make</HeroWord>{" "}
              <HeroWord dim={dim(7)} fillDelay={2.32} className="font-cond-heavy" innerRef={setWordRef(7)}>it</HeroWord>{" "}
              <span className="inline-block whitespace-nowrap text-[0.88em]">
                <HeroWord dim={dim(8)} revealDelay={2.85} innerRef={setWordRef(8)} className="serif-italic bg-gradient-to-r from-brand-300 via-[#6db6ff] to-mint bg-clip-text font-normal lowercase tracking-normal text-transparent">generate</HeroWord>{" "}
                <HeroWord dim={dim(9)} revealDelay={3.0} innerRef={setWordRef(9)} className="serif-italic bg-gradient-to-r from-brand-300 via-[#6db6ff] to-mint bg-clip-text font-normal lowercase tracking-normal text-transparent">business.</HeroWord>
              </span>
            </RevealLine>

            {/* Editor-style horizontal guides that travel with the selection (video reference) */}
            {scanStarted && boxes[activeWord] && (
              <>
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ top: boxes[activeWord].y }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute -left-5 -right-5 border-t border-dotted border-mint/25"
                />
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ top: boxes[activeWord].y + boxes[activeWord].h }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute -left-5 -right-5 border-t border-dotted border-mint/25"
                />
              </>
            )}

            {/* Design-tool style selection box scanning the headline words (video reference) */}
            {scanStarted && boxes[activeWord] && (
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ x: boxes[activeWord].x, y: boxes[activeWord].y, width: boxes[activeWord].w, height: boxes[activeWord].h, opacity: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute left-0 top-0 border-[1.5px] border-dotted border-mint"
              >
                <span className="absolute -left-[5px] -top-[5px] h-2 w-2 rounded-[2px] border border-ink bg-mint" />
                <span className="absolute -right-[5px] -top-[5px] h-2 w-2 rounded-[2px] border border-ink bg-mint" />
                <span className="absolute -bottom-[5px] -left-[5px] h-2 w-2 rounded-[2px] border border-ink bg-mint" />
                <span className="absolute -bottom-[5px] -right-[5px] h-2 w-2 rounded-[2px] border border-ink bg-mint" />
              </motion.span>
            )}
          </motion.h1>

          <div className="mt-10">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.95 }}
                className="max-w-xl text-base leading-8 text-ash sm:text-lg"
              >
                Digital marketing, website &amp; app development, SEO, Meta ads, video &amp; photo shoot, social media, WhatsApp marketing and
                graphic design — delivered by one team, connected into one system, and explained in plain language.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1.12 }}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              >
                <button onClick={() => openQuote()} className="btn-pill h-14 bg-brand px-8 text-sm text-white hover:bg-brand-600">
                  Get Free Consultation <Icon name="arrow-up-right" className="h-4 w-4" />
                </button>
                <Link to="/services" className="btn-pill h-14 border border-white/15 bg-white/[0.03] px-8 text-sm text-bone hover:bg-white/10">
                  <Icon name="layers" className="h-4 w-4 text-brand-300" /> Explore all services
                </Link>
                <a
                  href={wa("Hi Grow Karoo, I need a free consultation for my business.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill h-14 bg-whatsapp px-8 text-sm text-white"
                >
                  <Icon name="message-circle" className="h-4 w-4" /> WhatsApp us
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.28 }}
                className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-bold text-ash"
              >
                <span className="flex items-center gap-2">
                  <Stars rating={4.8} size="h-3.5 w-3.5" /> {AVG_RATING}/5 average client rating
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="shield-check" className="h-4 w-4 text-mint" /> No ranking guarantees — honest reporting
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="file-text" className="h-4 w-4 text-brand-300" /> Written scope before work starts
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="mt-7 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-dust"
              >
                <Icon name="map-pin" className="h-3.5 w-3.5 text-brand-300" /> {LOCATION.areas.join(" · ")}
              </motion.p>
            </div>
          </div>

            <motion.div
              initial={{ opacity: 0, y: 44, rotate: 1.2, scale: 0.98, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, rotate: 0, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.95, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <HeroDashboard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ---------------- STATS ---------------- */}
      <section className="mx-auto max-w-[1400px] px-4 pb-8 sm:px-8">
        <Reveal>
          <StatStrip items={STATS} />
        </Reveal>
      </section>

      {/* ---------------- MARQUEE ---------------- */}
      <div className="mt-10">
        <Marquee
          outlined
          items={[
            "Digital Marketing",
            "Website Development",
            "App Development",
            "SEO",
            "Meta Ads",
            "Video & Photo Shoot",
            "Social Media",
            "WhatsApp Marketing",
            "Graphic Design",
            "Lead Generation",
          ]}
        />
      </div>

      {/* ---------------- SERVICES ---------------- */}
      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHead
            eyebrow="Our services"
            title={
              <>
                Ten services. <span className="serif-italic font-normal text-brand-300">Each one explained in full.</span>
              </>
            }
            sub="Click any service to open its complete page — what is included, how we work, which tools we use, what it costs and the questions clients usually ask."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.06}>
              <ServiceCard service={s} index={i} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <div className="card-bone flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-12">
            <div>
              <p className="eyebrow text-ink/60">Free planning tool</p>
              <h3 className="section-title mt-3 text-3xl sm:text-4xl">Not sure which service you actually need?</h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-ink/70">
                Take the 60-second service finder. Answer four questions and get a recommended stack with realistic pricing — no email required.
              </p>
            </div>
            <Link to="/services#finder" className="btn-pill h-14 shrink-0 bg-ink px-8 text-sm text-bone hover:bg-black">
              Start the finder <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ---------------- CONNECTED SYSTEM ---------------- */}
      <section className="border-y border-white/10 bg-coal py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <Reveal>
            <SectionHead
              eyebrow="The connected system"
              title={
                <>
                  How everything <span className="serif-italic font-normal text-brand-300">works together</span>
                </>
              }
              sub="Separate random activities rarely produce results. Here is how a connected growth system actually flows — click any stage to see what happens."
            />
          </Reveal>
          <Reveal className="mt-12">
            <SystemFlow />
          </Reveal>
        </div>
      </section>

      {/* ---------------- WORK ---------------- */}
      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHead
              eyebrow="Selected work"
              title={
                <>
                  Real projects, <span className="serif-italic font-normal text-brand-300">explained properly</span>
                </>
              }
              sub="Each case study covers the challenge, the approach, the deliverables, the technology used and the outcomes reported by the client."
            />
            <Link to="/work" className="btn-pill h-13 shrink-0 self-start border border-white/15 px-7 text-sm text-bone hover:bg-white/10">
              View all case studies <Icon name="arrow-up-right" className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {WORK.slice(0, 2).map((w, i) => (
            <Reveal key={w.slug} delay={(i % 2) * 0.08}>
              <WorkCard work={w} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- PROCESS ---------------- */}
      <section className="border-y border-white/10 bg-coal py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <Reveal>
            <SectionHead
              eyebrow="How we work"
              title={
                <>
                  From first call to <span className="serif-italic font-normal text-brand-300">monthly growth</span>
                </>
              }
              sub="You always know what is being worked on, what is needed from you and what happens next."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.07}>
                <article className="card-xl flex h-full flex-col p-7 sm:p-8">
                  <span className="grid h-13 w-13 place-items-center rounded-full bg-brand font-mono text-sm font-bold text-white">{p.n}</span>
                  <h3 className="display mt-6 text-2xl font-black tracking-[-0.03em] text-bone">{p.t}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-ash">{p.d}</p>
                  <p className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs font-bold leading-5 text-brand-300">{p.o}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- PRICING STACKS ---------------- */}
      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHead
            eyebrow="Pricing"
            title={
              <>
                Simple stacks, <span className="serif-italic font-normal text-brand-300">transparent add-ons</span>
              </>
            }
            sub="Choose a single service or a connected stack. Ad spend is always paid directly to the platform — we never mark it up."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {COMBOS.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.07}>
              <div className={`relative flex h-full flex-col p-7 sm:p-9 ${c.popular ? "card-brand" : "card-xl"}`}>
                {c.popular && (
                  <span className="absolute -top-3 left-8 rounded-full bg-bone px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink">
                    Most popular
                  </span>
                )}
                <h3 className="display text-2xl font-black tracking-[-0.035em]">{c.name}</h3>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="display text-4xl font-black tracking-[-0.045em] sm:text-5xl">{inr(c.price)}</span>
                  <span className={`text-xs font-semibold ${c.popular ? "text-white/80" : "text-dust"}`}>/month</span>
                </div>
                <p className={`mt-2 text-xs font-bold ${c.popular ? "text-white" : "text-mint"}`}>{c.save}</p>
                <p className={`mt-4 text-sm leading-6 ${c.popular ? "text-white/85" : "text-ash"}`}>{c.desc}</p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {c.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2.5 text-xs font-semibold leading-5 ${c.popular ? "text-white" : "text-ash"}`}>
                      <Icon name="check" className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${c.popular ? "text-white" : "text-mint"}`} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openQuote({ service: c.name, plan: `${c.name} (${inr(c.price)}/month)` })}
                  className={`btn-pill mt-8 h-13 w-full text-sm ${
                    c.popular ? "bg-ink text-bone hover:bg-black" : "border border-white/15 bg-white/[0.04] text-bone hover:bg-white/10"
                  }`}
                >
                  Choose {c.name}
                </button>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-9 text-center">
          <Link to="/pricing" className="btn-pill h-13 border border-white/15 px-7 text-sm text-bone hover:bg-white/10">
            Open full pricing, comparison &amp; estimator <Icon name="arrow-up-right" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ---------------- ROI ESTIMATOR ---------------- */}
      <section className="border-y border-white/10 bg-coal py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-4 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <Reveal>
            <SectionHead
              eyebrow="Free planning tool"
              title={
                <>
                  Estimate your <span className="serif-italic font-normal text-brand-300">monthly leads</span>
                </>
              }
              sub="Move the sliders to see what a realistic funnel could produce. Use it to sanity-check budgets before you spend — the numbers are illustrative, not a promise."
            />
            <ul className="mt-7 space-y-3 text-sm font-semibold text-ash">
              {[
                "Cost per lead depends on your offer, city and competition",
                "Conversion depends mostly on response speed and follow-up",
                "We help you improve all three over time",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-mint" /> {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <RoiEstimator />
          </Reveal>
        </div>
      </section>

      {/* ---------------- REVIEWS ---------------- */}
      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHead
              eyebrow="Client reviews"
              title={
                <>
                  What clients say about <span className="serif-italic font-normal text-brand-300">working with us</span>
                </>
              }
              sub="Reviews collected from clients via WhatsApp and Google. Some clients requested role-only attribution."
            />
            <Link to="/reviews" className="btn-pill h-13 shrink-0 self-start border border-white/15 px-7 text-sm text-bone hover:bg-white/10">
              Read all reviews <Icon name="arrow-up-right" className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.slice(0, 6).map((r, i) => (
            <Reveal key={r.name + r.role} delay={(i % 3) * 0.06}>
              <ReviewCard review={r} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- TECH ---------------- */}
      <section className="border-y border-white/10 bg-coal py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <Reveal>
            <SectionHead
              eyebrow="Tools & technology"
              title={
                <>
                  The stack we <span className="serif-italic font-normal text-brand-300">actually use</span>
                </>
              }
              sub="We pick tools based on your budget and goals — not on what is fashionable. Here is the toolkit behind our websites, apps, campaigns and reports."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOOLS.slice(0, 8).map((c, i) => (
              <Reveal key={c.cat} delay={(i % 4) * 0.05}>
                <div className="card-xl h-full p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-300">{c.cat}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {c.items.map((it) => (
                      <span key={it[0]} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold text-ash">
                        {it[0]}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-9 text-center">
            <Link to="/tech" className="btn-pill h-13 border border-white/15 px-7 text-sm text-bone hover:bg-white/10">
              See the full tech &amp; tools page <Icon name="arrow-up-right" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- BLOG ---------------- */}
      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHead
            eyebrow="From the blog"
            title={
              <>
                Practical guides, <span className="serif-italic font-normal text-brand-300">no fluff</span>
              </>
            }
            sub="Written for business owners, not developers. Every guide is free and jargon-free."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {POSTS.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.07}>
              <Link to={`/blog/${p.slug}`} className="group card-xl flex h-full flex-col p-7 transition duration-500 hover:-translate-y-1.5 hover:border-white/25 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-white/12 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-brand-300">{p.category}</span>
                  <span className="font-mono text-[11px] text-dust">{p.read}</span>
                </div>
                <h3 className="display mt-5 text-2xl font-black leading-tight tracking-[-0.035em] text-bone">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-ash">{p.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-300">
                  Read article <Icon name="arrow-up-right" className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="border-t border-white/10 bg-coal py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-8">
          <Reveal>
            <SectionHead
              align="center"
              eyebrow="FAQs"
              title={
                <>
                  Common questions <span className="serif-italic font-normal text-brand-300">before starting</span>
                </>
              }
            />
          </Reveal>
          <Reveal className="mt-12">
            <Accordion items={FAQS.slice(0, 6)} />
          </Reveal>
          <div className="mt-9 text-center">
            <Link to="/faq" className="btn-pill h-13 border border-white/15 px-7 text-sm text-bone hover:bg-white/10">
              Browse all {FAQS.length} FAQs <Icon name="arrow-up-right" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}