import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { PageHero, SectionHead, Stars, CtaBand } from "../components/Bits";
import { REVIEWS, AVG_RATING, type Review } from "../data/reviews";
import { useQuote } from "../components/QuoteContext";

const ACCENTS = [
  { from: "#237ff5", to: "#29c7a6" },
  { from: "#8b5cf6", to: "#ec4899" },
  { from: "#f59e0b", to: "#f97316" },
  { from: "#10b981", to: "#237ff5" },
  { from: "#ec4899", to: "#8b5cf6" },
  { from: "#06b6d4", to: "#237ff5" },
];
const accentOf = (r: Review) => ACCENTS[Math.max(0, REVIEWS.indexOf(r)) % ACCENTS.length];
const initialsOf = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase() || "•";

function TiltCard({ review, decorative = false, onOpen }: { review: Review; decorative?: boolean; onOpen: (r: Review) => void }) {
  const accent = accentOf(review);
  const tilt = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateY(${(px * 14).toFixed(2)}deg) rotateX(${(-py * 12).toFixed(2)}deg) scale(1.03)`;
  };
  const reset = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
  };
  return (
    <div style={{ perspective: 900 }} className="shrink-0" aria-hidden={decorative || undefined} data-nosnippet={decorative ? "" : undefined}>
      <div
        role="button"
        tabIndex={decorative ? -1 : 0}
        aria-label={decorative ? undefined : `Read full review by ${review.name}`}
        onClick={() => onOpen(review)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen(review);
          }
        }}
        onMouseMove={tilt}
        onMouseLeave={reset}
        className="group/card relative w-[min(85vw,360px)] cursor-pointer overflow-hidden rounded-[1.75rem] border border-white/12 bg-coal p-6 shadow-[0_18px_45px_rgba(0,0,0,0.35)] transition-transform duration-150 ease-out will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <span className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${accent.from}, ${accent.to})` }} />
        <span
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover/card:opacity-45"
          style={{ background: accent.from }}
        />
        <div className="relative flex items-center gap-3">
          <span
            aria-hidden="true" data-nosnippet=""
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full font-mono text-xs font-bold text-white"
            style={{ background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`, boxShadow: `0 8px 24px ${accent.from}55` }}
          >
            {initialsOf(review.name)}
          </span>{" "}
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-bone">{review.name}</p>{" "}
            <p className="truncate text-[11px] text-dust">{review.role}</p>{" "}
          </div>
        </div>
        <div className="relative mt-4 flex items-center gap-2">
          <Stars rating={review.rating} />
          <span className="text-xs font-bold text-amber-300">{review.rating}</span>{" "}
        </div>
        <p className="relative mt-3 line-clamp-4 min-h-[96px] text-sm leading-6 text-ash">“{review.text}”</p>{" "}
        <div className="relative mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="rounded-full border px-3 py-1 text-[11px] font-semibold" style={{ borderColor: `${accent.from}66`, color: accent.to }}>
            {review.service}
          </span>{" "}
          <span data-nosnippet="" className="flex items-center gap-1 text-[11px] font-bold" style={{ color: accent.to }}>
            Tap to read <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Reviews() {
  const [sent, setSent] = useState(false);
  const { openQuote } = useQuote();
  const services = ["All", ...Array.from(new Set(REVIEWS.map((r) => r.service)))];
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? REVIEWS : REVIEWS.filter((r) => r.service === filter);
  const [openReview, setOpenReview] = useState<Review | null>(null);
  const openAccent = openReview ? accentOf(openReview) : ACCENTS[0];

  useEffect(() => {
    if (!openReview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenReview(null);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [openReview]);

  // Seamless loop: enough repetitions that one half always fills the screen.
  const half = Array.from({ length: Math.ceil(8 / Math.max(list.length, 1)) }, () => list).flat();
  const trackItems = import.meta.env.SSR ? list : [...half, ...half];
  const scrollSecs = Math.max(30, half.length * 7);

  return (
    <>
      <PageHero
        eyebrow="Client reviews"
        title={
          <>
            What clients say{" "}<span className="serif-italic font-normal text-brand-300">about working with us</span>
          </>
        }
        sub="Reviews collected from clients via WhatsApp and Google. Some clients requested role-only attribution."
        chips={[`${AVG_RATING}/5 average rating`, `${REVIEWS.length} reviews`, "No paid testimonials"]}
      />

      <section className="relative overflow-hidden py-16 sm:py-24">
        <div className="pointer-events-none absolute -top-24 left-[8%] h-72 w-72 rounded-full bg-brand/15 blur-[110px]" />
        <div className="pointer-events-none absolute right-[6%] top-1/3 h-72 w-72 rounded-full bg-[#8b5cf6]/10 blur-[110px]" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-mint/10 blur-[110px]" />

        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center">
            {services.map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`shrink-0 rounded-full px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                  filter === s
                    ? "bg-gradient-to-r from-[#237ff5] to-[#29c7a6] text-white shadow-lg shadow-brand/25"
                    : "border border-white/12 bg-ink/60 text-dust backdrop-blur hover:border-white/30 hover:text-bone"
                }`}
              >
                {s}{" "}
              </button>
            ))}
          </div>

          <div className="reviews-marquee relative mt-10 overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-ink to-transparent sm:w-28" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-ink to-transparent sm:w-28" />
            <div className={`${import.meta.env.SSR ? "flex overflow-x-auto" : "review-track"} gap-5 py-2 pr-5`} style={{ animationDuration: `${scrollSecs}s` }}>
              {trackItems.map((r, i) => (
                <TiltCard key={i} review={r} decorative={i >= list.length} onOpen={setOpenReview} />
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-xs font-semibold text-dust">Reviews keep scrolling — hover to pause, click any review to read it in full.</p>{" "}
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
                <Icon name="mail" className="h-4 w-4" /> Send by email{" "}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card-xl p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <Stars rating={AVG_RATING} size="h-5 w-5" />
                <span className="display text-2xl font-black text-bone">{AVG_RATING}/5</span>{" "}
              </div>
              <p className="mt-3 text-sm leading-7 text-ash">
                Average across {REVIEWS.length} client reviews. We publish what clients actually said — including the 4.5s, not only the 5s.
              </p>{" "}
              <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
                {["We never buy or incentivise reviews", "Negative feedback is fixed, not hidden", "Names can be withheld on request"].map((t) => (
                  <p key={t} className="flex items-center gap-3 text-sm font-semibold text-bone">
                    <Icon name="shield-check" className="h-4 w-4 text-mint" /> {t}{" "}
                  </p>
                ))}
              </div>
              {sent ? (
                <p className="mt-6 rounded-2xl border border-mint/30 bg-mint/10 p-4 text-sm font-semibold text-mint">Thank you — your message has been opened in your email app.</p>
              ) : (
                <button onClick={() => { setSent(true); openQuote(); }} className="btn-pill mt-6 h-12 w-full border border-white/15 text-sm text-bone hover:bg-white/10">
                  Start a project instead{" "}
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Full review modal — opens on card click */}
      <AnimatePresence>
        {openReview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenReview(null)}
            className="fixed inset-0 z-[90] grid place-items-center bg-ink/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`Review by ${openReview.name}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 28, rotateX: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              style={{ transformPerspective: 900 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-white/15 bg-coal p-8 shadow-2xl sm:p-10"
            >
              <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: `linear-gradient(90deg, ${openAccent.from}, ${openAccent.to})` }} />
              <span
                className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-25 blur-3xl"
                style={{ background: openAccent.from }}
              />
              <button
                onClick={() => setOpenReview(null)}
                aria-label="Close review"
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/15 text-bone transition hover:bg-white/10"
              >
                <Icon name="x" className="h-4 w-4" />
              </button>

              <div className="relative flex items-center gap-4">
                <span
                  className="grid h-16 w-16 shrink-0 place-items-center rounded-full font-mono text-sm font-bold text-white"
                  style={{ background: `linear-gradient(135deg, ${openAccent.from}, ${openAccent.to})`, boxShadow: `0 10px 30px ${openAccent.from}66` }}
                >
                  {initialsOf(openReview.name)}
                </span>{" "}
                <div className="min-w-0">
                  <h3 className="display truncate text-2xl font-black tracking-[-0.02em] text-bone">{openReview.name}</h3>{" "}
                  <p className="truncate text-sm text-dust">{openReview.role}</p>{" "}
                </div>
              </div>

              <div className="relative mt-5 flex flex-wrap items-center gap-2">
                <Stars rating={openReview.rating} size="h-5 w-5" />
                <span className="text-sm font-bold text-amber-300">{openReview.rating}/5</span>{" "}
                <span
                  className="rounded-full border px-3 py-1 text-[11px] font-semibold"
                  style={{ borderColor: `${openAccent.from}66`, color: openAccent.to }}
                >
                  {openReview.service}
                </span>{" "}
                <span className="rounded-full border border-white/12 px-3 py-1 text-[11px] font-semibold text-ash">{openReview.date}</span>{" "}
              </div>

              <p className="relative mt-6 text-base leading-8 text-bone">“{openReview.text}”</p>{" "}

              <p className="relative mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-xs font-semibold text-mint">
                <Icon name="badge-check" className="h-4 w-4 shrink-0" /> Verified client review · Click outside or press Esc to close
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaBand title="Want results you can review?" />
    </>
  );
}