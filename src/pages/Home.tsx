import { Link } from "react-router-dom";
import { useMemo, useRef, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { BlogCard, BlogHeading } from "../components/BlogCard";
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

const statement = "Ten services. Each one explained in full.".split(" ");
const social = SERVICES.findIndex((service) => service.slug === "social-media");
const serviceLinks = [...SERVICES.slice(social), ...SERVICES.slice(0, social)].map(({ slug, shortName }) => ({
  label: slug === "video-photo-production" ? "Video & Photo Shoot" : shortName,
  to: `/services/${slug}`,
}));

// The red and green channels bend the two axes only near the rim of the glass.
function makeLensMap() {
  const canvas = document.createElement("canvas");
  const size = 256;
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const image = ctx.createImageData(size, size);
  const axis = Array.from({ length: size }, (_, i) => {
    const x = (i + 0.5) * 2 / size - 1;
    const edge = Math.max(0, (Math.abs(x) - 0.59) / 0.45);
    return 128 - 124 * Math.sign(x) * edge * edge * (3 - 2 * edge);
  });
  for (let i = 0; i < size * size; i++) {
    image.data[4 * i] = axis[i % size];
    image.data[4 * i + 1] = axis[Math.floor(i / size)];
    image.data[4 * i + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

function IntroWord({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const start = (index / (statement.length - 1)) * 0.64;
  const opacity = useTransform(progress, [start, start + 0.36], [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={index > 1 ? "serif-italic font-normal text-brand-300" : undefined}>
      {statement[index]}{" "}
    </motion.span>
  );
}

export default function Home({ loading }: { loading: boolean }) {
  const { openQuote } = useQuote();
  const reduceMotion = useReducedMotion() || import.meta.env.SSR;
  const lensMap = useMemo(() => reduceMotion ? undefined : makeLensMap(), [reduceMotion]);
  const hero = useRef<HTMLElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const steps = useRef<HTMLOListElement>(null);
  const stepsVisible = useInView(steps, { margin: "0px 0px -40px 0px" });
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const backdropY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const copyY = useTransform(scrollYProgress, [0, 0.3, 1], ["0%", "0%", "-11%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.18, 0.32, 0.6, 0.76], [1, 0.92, 0.79, 0.45, 0]);
  const { scrollYProgress: reading } = useScroll({ target: intro, offset: ["start 72%", "start 20%"] });
  const light = useTransform(reading, [0, 0.22, 0.52, 1], reduceMotion ? [1, 1, 1, 1] : [0, 0.18, 0.65, 1]);
  const introWords = statement.map((word, i) => <IntroWord key={word} index={i} progress={light} />);

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section ref={hero} className="studio-hero" aria-labelledby="studio-title" data-loading={loading}>
        {lensMap && (
          <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
            <filter id="studio-glass" primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
              <feImage href={lensMap} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="lens" />
              <feDisplacementMap in="SourceGraphic" in2="lens" scale="0.5" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </svg>
        )}
        <div className="studio-screen">
          <motion.div className="absolute inset-0" style={reduceMotion ? undefined : { y: backdropY }}>
            <HeroCanvas />
            <div className="grid-lines absolute inset-0 opacity-25" />
          </motion.div>
        </div>
        <motion.div className="studio-copy" style={reduceMotion ? undefined : { y: copyY, opacity: copyOpacity }}>
          <span className="studio-label inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2">
            <span className="live-dot h-2 w-2 shrink-0 rounded-full bg-mint" />
            <span className="eyebrow text-bone">Full-service digital growth agency · India</span>
          </span>
          <h1 id="studio-title" className="hero-title text-bone">
            <span><span>Aap Apna Business <span className="block">Sambhaalo.</span></span></span>{" "}
            <span><span className="heading-accent">Marketing Ki <span className="max-sm:block">Zimmedari Hamari.</span></span></span>
          </h1>
          <p className="studio-description text-ash">
            From your first website to daily customer enquiries, our team handles your SEO, Meta ads, content, design, and WhatsApp marketing under one roof — with zero jargon and clear monthly numbers.
          </p>
          <div className="studio-actions">
            <button onClick={() => openQuote()} className="btn-pill bg-brand text-white hover:bg-brand-600">
              Get Free Consultation <Icon name="arrow-up-right" className="h-4 w-4" />
            </button>
            <Link to="/services" className="btn-pill border border-white/15 bg-white/[0.03] text-bone hover:bg-white/10">
              <Icon name="layers" className="h-4 w-4 text-brand-300" /> Explore all services
            </Link>
            <a href={wa("Hi Grow Karoo, I need a free consultation for my business.")} target="_blank" rel="noopener noreferrer" className="btn-pill bg-whatsapp text-white">
              <Icon name="message-circle" className="h-4 w-4" /> WhatsApp us
            </a>
          </div>
          <ul className="studio-proof text-xs font-bold text-ash">
            <li><Stars rating={AVG_RATING} size="h-3.5 w-3.5" /> {AVG_RATING}/5 average client rating</li>
            <li><Icon name="shield-check" className="h-4 w-4 text-mint" /> No ranking guarantees — honest reporting</li>
            <li><Icon name="file-text" className="h-4 w-4 text-brand-300" /> Written scope before work starts</li>
          </ul>
          <p className="studio-locations font-mono uppercase text-dust">
            <Icon name="map-pin" className="mr-2 inline h-3.5 w-3.5 text-brand-300" />Lucknow · {LOCATION.areas.slice(1).join(" · ")}
          </p>
        </motion.div>
      </section>

      <section id="home-stats" className="mx-auto max-w-[1400px] px-4 pt-6 pb-8 sm:px-8 sm:pt-10 lg:pt-12">
        <Reveal><StatStrip items={STATS} /></Reveal>
      </section>

      {/* ---------------- SERVICES ---------------- */}
      <nav className="studio-marquees" aria-label="Our services" data-static={reduceMotion || undefined}>
        <Marquee items={serviceLinks.slice(0, 5)} />
        <Marquee items={serviceLinks.slice(5)} />
      </nav>

      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 sm:py-28">
        <div ref={intro} className="studio-intro">
          <SectionHead
            eyebrow="Our services"
            title={<>{introWords.slice(0, 2)}<span className="accent-line">{introWords.slice(2)}</span></>}
            sub="Click any service to open its complete page — what is included, how we work, which tools we use, what it costs and the questions clients usually ask."
          />
        </div>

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
              <p className="eyebrow text-ink/60!">Free planning tool</p>
              <h3 className="finder-title mt-3">Not sure which service you actually need?</h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-ink/70!">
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
      <section className="work-process relative isolate border-y border-white/10 bg-black py-20 sm:py-28" data-playing={stepsVisible || import.meta.env.SSR}>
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
          <ol ref={steps} className="process-steps mt-12 sm:mt-16" aria-label="How we work">
            {PROCESS.map((p, i) => (
              <li key={p.n} style={{ "--step": i } as CSSProperties}>
                <div className="flex items-center">
                  <span className="rounded-full border border-brand-300/75 bg-brand/10 px-4 py-1.5 font-mono text-xs font-medium tracking-wider text-bone uppercase">Step {p.n}</span>
                  {i < PROCESS.length - 1 && <span className="process-connector" aria-hidden="true"><i /></span>}
                </div>
                <h3 className="mt-5">{p.t}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-ash xl:text-base">{p.d}</p>
                <p className="mt-5 text-[13px] leading-5 font-semibold text-brand-300">{p.o}</p>
              </li>
            ))}
          </ol>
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
                <div className="mt-4 flex items-baseline gap-1.5 lg:max-[1060px]:gap-0.5">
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
      <section className="blog-preview" aria-label="From the blog">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <Reveal><BlogHeading preview /></Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.07}><BlogCard post={post} /></Reveal>
            ))}
          </div>
          <div className="mt-9 text-center">
            <Link to="/blog" className="btn-pill h-13 border border-white/15 px-7 text-sm text-bone hover:bg-white/10">
              View all articles <Icon name="arrow-up-right" className="h-4 w-4" />
            </Link>
          </div>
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