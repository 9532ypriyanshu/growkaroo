import { motion } from "framer-motion";

const name = "Growkaroo";

export const Loader = () => (
  <motion.div
    role="status"
    aria-label={name}
    className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-ink"
    exit={{ y: "-100%" }}
    transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
  >
    <motion.div
      aria-hidden="true"
      className="absolute inset-0"
      style={{ background: "radial-gradient(ellipse 54% 46% at 43% 53%, #237ff522, transparent), radial-gradient(ellipse 40% 34% at 68% 57%, #29c7a610, transparent)" }}
      initial={{ scale: 0.72, opacity: 0.3 }}
      animate={{ scale: 1.12, opacity: 1 }}
      transition={{ duration: 1.45, ease: "easeOut" }}
    />
    <div className="grain absolute inset-0 opacity-40" />

    <div aria-hidden="true" className="display relative text-[min(14.8vw,22svh)] leading-none font-black tracking-[-0.04em] sm:text-[min(11vw,22svh,12rem)]">
      <div className="flex overflow-hidden pr-[0.04em] pb-[0.1em]">
        {name.split("").map((letter, i) => (
          <motion.span
            key={i}
            className={i < 4 ? "text-bone" : "text-brand"}
            initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.6, delay: i * 0.045, ease: [0.18, 0.8, 0.22, 1] }}
          >
            {letter}
          </motion.span>
        ))}
      </div>
      <div className="relative mx-[0.045em] mt-[0.08em] h-[2px] rounded-full bg-white/10">
        <motion.div
          className="absolute inset-0 origin-left rounded-full bg-linear-to-r from-brand via-brand-300 to-mint"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.32, ease: [0.45, 0, 0.2, 1] }}
        >
          <span className="absolute inset-0 rounded-full [background:inherit] blur-[6px]" />
          <span className="absolute top-1/2 right-0 h-1 w-1 -translate-y-1/2 rounded-full bg-bone shadow-[0_0_8px_2px_var(--color-mint)]" />
        </motion.div>
      </div>
    </div>
  </motion.div>
);
