import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "./Icon";
import { SYSTEM_FLOW } from "../data/site";

export const SystemFlow = () => {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {SYSTEM_FLOW.map((s, i) => (
          <button
            key={s.t}
            onClick={() => setActive(i)}
            className={`group rounded-[1.75rem] border p-5 text-left transition duration-300 hover:-translate-y-1 ${
              active === i ? "border-brand bg-brand text-white" : "border-white/10 bg-coal hover:border-white/25"
            }`}
          >
            <span
              className={`grid h-11 w-11 place-items-center rounded-full border transition ${
                active === i ? "border-white/40 bg-white/15 text-white" : "border-white/12 text-bone group-hover:border-brand group-hover:bg-brand group-hover:text-white"
              }`}
            >
              <Icon name={s.icon} className="h-5 w-5" />
            </span>
            <p className={`display mt-4 text-lg font-black tracking-[-0.03em] ${active === i ? "text-white" : "text-bone"}`}>{s.t}</p>
            <p className={`mt-1.5 text-xs font-semibold leading-5 ${active === i ? "text-white/85" : "text-dust"}`}>{s.d}</p>
          </button>
        ))}
      </div>

      <div className="mt-4 overflow-hidden rounded-[1.75rem] border border-white/10 bg-graphite p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-white">
              <Icon name="check" className="h-5 w-5" />
            </span>
            <div>
              <h3 className="display text-xl font-black tracking-[-0.03em] text-bone sm:text-2xl">
                {String(active + 1).padStart(2, "0")} — {SYSTEM_FLOW[active].t}
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-ash">{SYSTEM_FLOW[active].detail}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};