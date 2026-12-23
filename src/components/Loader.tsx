import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";

const LETTERS = "growkaroo".split("");
const CYCLE = ["Website", "SEO", "Social Media", "Meta Ads", "WhatsApp Marketing"];
const RING_C = 2 * Math.PI * 52;

/**
 * Brand loading screen shown when the website first opens — matched to the
 * Grow Karoo theme (ink black, brand blue, mint):
 * a gradient progress ring drawing itself around the logo mark, a slowly
 * rotating dotted orbit ring, the wordmark filling in letter by letter
 * (grey -> bone/brand), a gradient underline sweep, and a live percentage
 * while the service line cycles through what the agency does.
 */
export const Loader = () => {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 1.25,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setPct(Math.round(v)),
    });
    return () => controls.stop();
  }, []);

  const cycleWord = CYCLE[Math.min(CYCLE.length - 1, Math.floor(pct / 20))];

  return (
    <motion.div
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.45, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-ink"
      role="status"
      aria-label="Loading Grow Karoo"
    >
      <div className="grain absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[100px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.03]" />

      <div className="relative flex flex-col items-center px-6 text-center">
        {/* Logo mark inside a drawing progress ring + rotating dotted orbit */}
        <div className="relative grid h-28 w-28 place-items-center">
          <motion.span
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-3 rounded-full border border-dotted border-white/15"
          />
          <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
            <defs>
              <linearGradient id="loaderGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#237ff5" />
                <stop offset="100%" stopColor="#29c7a6" />
              </linearGradient>
            </defs>
            <circle cx="60" cy="60" r="52" fill="none" strokeWidth="3" style={{ stroke: "var(--color-smoke)" }} />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="url(#loaderGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={RING_C}
              strokeDashoffset={RING_C * (1 - pct / 100)}
            />
          </svg>
          <motion.img
            src="/grow.png"
            alt=""
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-16 w-16 rounded-2xl object-contain"
          />
        </div>

        {/* Wordmark filling in letter by letter */}
        <div className="mt-6 flex flex-col items-stretch">
          <div className="display flex text-5xl font-black tracking-[-0.04em] sm:text-6xl" aria-label="Grow Karoo">
            {LETTERS.map((ch, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                initial={{ opacity: 0, y: 16, color: "#3d3d3d" }}
                animate={{ opacity: 1, y: 0, color: i < 4 ? "var(--color-bone)" : "#237ff5" }}
                transition={{ delay: 0.12 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch}
              </motion.span>
            ))}
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.7, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 h-[2px] origin-left rounded-full"
            style={{ background: "linear-gradient(90deg,#237ff5,#29c7a6)" }}
          />
        </div>

        <div className="mt-6 flex w-56 items-center justify-between sm:w-64">
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-dust">
            Loading
            <motion.span
              key={cycleWord}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="inline-block text-brand-300"
            >
              {cycleWord}
            </motion.span>
          </span>
          <span className="font-mono text-[11px] font-bold text-brand-300">{pct}%</span>
        </div>

        <span className="live-dot mt-5 h-2 w-2 rounded-full bg-mint" />
      </div>
    </motion.div>
  );
};
