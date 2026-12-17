import { useState } from "react";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { PageHero, SectionHead, ReviewCard, Stars, CtaBand } from "../components/Bits";
import { REVIEWS, AVG_RATING } from "../data/reviews";
import { useQuote } from "../components/QuoteContext";

export default function Reviews() {
  const [sent, setSent] = useState(false);
  const { openQuote } = useQuote();
  const services = ["All", ...Array.from(new Set(REVIEWS.map((r) => r.service)))];
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? REVIEWS : REVIEWS.filter((r) => r.service === filter);

  return (
    <>
      <PageHero
        eyebrow="Client reviews"
        title={
          <>
            What clients say <span className="serif-italic font-normal text-brand-300">about working with us</span>
          </>
        }
        sub="Reviews collected from clients via WhatsApp and Google. Some clients requested role-only attribution."
        chips={[`${AVG_RATING}/5 average rating`, `${REVIEWS.length} reviews`, "No paid testimonials"]}
      />

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
          {services.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`shrink-0 rounded-full px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                filter === s ? "bg-brand text-white" : "border border-white/12 text-dust hover:text-bone"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((r, i) => (
            <Reveal key={r.name + r.role + r.service} delay={(i % 3) * 0.05}>
              <ReviewCard review={r} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-coal py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-4 sm:px-8 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <SectionHead eyebrow="Write a review" title={<>Worked with us? <span className="serif-italic font-normal text-brand-300">Tell others.</span></>} sub="Send your feedback on WhatsApp or by email — we publish reviews with your name or role, whichever you prefer." />
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://wa.me/919532682449?text=Hi%20Grow%20Karoo%2C%20I%20would%20like%20to%20share%20a%20review."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill h-14 bg-whatsapp px-7 text-sm text-white"
              >
                <Icon name="message-circle" className="h-4 w-4" /> Send on WhatsApp
              </a>
              <a href="mailto:help@growkaroo.in?subject=Client%20review" className="btn-pill h-14 border border-white/15 px-7 text-sm text-bone hover:bg-white/10">
                <Icon name="mail" className="h-4 w-4" /> Send by email
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card-xl p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <Stars rating={AVG_RATING} size="h-5 w-5" />
                <span className="display text-2xl font-black text-bone">{AVG_RATING}/5</span>
              </div>
              <p className="mt-3 text-sm leading-7 text-ash">
                Average across {REVIEWS.length} client reviews. We publish what clients actually said — including the 4.5s, not only the 5s.
              </p>
              <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
                {["We never buy or incentivise reviews", "Negative feedback is fixed, not hidden", "Names can be withheld on request"].map((t) => (
                  <p key={t} className="flex items-center gap-3 text-sm font-semibold text-bone">
                    <Icon name="shield-check" className="h-4 w-4 text-mint" /> {t}
                  </p>
                ))}
              </div>
              {sent ? (
                <p className="mt-6 rounded-2xl border border-mint/30 bg-mint/10 p-4 text-sm font-semibold text-mint">Thank you — your message has been opened in your email app.</p>
              ) : (
                <button onClick={() => { setSent(true); openQuote(); }} className="btn-pill mt-6 h-12 w-full border border-white/15 text-sm text-bone hover:bg-white/10">
                  Start a project instead
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Want results you can review?" />
    </>
  );
}