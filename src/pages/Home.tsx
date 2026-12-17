import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { HeroDashboard } from "../components/HeroDashboard";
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

export default function Home() {
  const { openQuote } = useQuote();

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40">
        <div className="grid-lines absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute -top-48 left-1/4 h-[520px] w-[520px] rounded-full bg-brand/20 blur-[140px]" />
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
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
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.2, 0.7, 0.2, 1] }}
            className="hero-title mt-7 text-[clamp(2.45rem,8.6vw,8.2rem)]"
          >
            We build your
            <br />
            online presence
            <br />
            and make it{" "}
            <span className="serif-italic font-normal lowercase tracking-normal text-brand-300">generate business.</span>
          </motion.h1>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.18 }}
                className="max-w-xl text-base leading-8 text-ash sm:text-lg"
              >
                Digital marketing, website &amp; app development, SEO, Meta ads, video &amp; photo shoot, social media, WhatsApp marketing and
                graphic design — delivered by one team, connected into one system, and explained in plain language.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.26 }}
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
                transition={{ duration: 0.8, delay: 0.36 }}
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
                transition={{ duration: 0.8, delay: 0.42 }}
                className="mt-7 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-dust"
              >
                <Icon name="map-pin" className="h-3.5 w-3.5 text-brand-300" /> {LOCATION.areas.join(" · ")}
              </motion.p>
            </div>

            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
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
          {WORK.map((w, i) => (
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