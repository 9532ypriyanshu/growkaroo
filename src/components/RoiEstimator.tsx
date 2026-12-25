import { useState } from "react";
import { Icon } from "./Icon";
import { inr, inrShort } from "../lib/format";
import { useQuote } from "./QuoteContext";

const Slider = ({ label, value, min, max, step, display, onChange }: { label: string; value: number; min: number; max: number; step: number; display: string; onChange: (v: number) => void }) => (
  <div>
    <div className="flex items-center justify-between">
      <span className="text-xs font-bold uppercase tracking-wider text-dust">{label}</span>
      <span className="display text-lg font-black tracking-[-0.03em] text-bone">{display}</span>
    </div>
    <input type="range" aria-label={label} className="gk-range mt-3" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
  </div>
);

export const RoiEstimator = () => {
  const [budget, setBudget] = useState(25000);
  const [cpl, setCpl] = useState(180);
  const [conv, setConv] = useState(12);
  const [aov, setAov] = useState(8500);
  const { openQuote } = useQuote();

  const leads = Math.round(budget / cpl);
  const customers = Math.round((leads * conv) / 100);
  const revenue = customers * aov;
  const roas = (revenue / budget).toFixed(1);

  return (
    <div className="card-xl p-6 sm:p-9">
      <div className="space-y-6">
        <Slider label="Monthly ad budget" value={budget} min={5000} max={200000} step={5000} display={inr(budget)} onChange={setBudget} />
        <Slider label="Expected cost per lead" value={cpl} min={50} max={1000} step={10} display={inr(cpl)} onChange={setCpl} />
        <Slider label="Lead → customer rate" value={conv} min={1} max={50} step={1} display={`${conv}%`} onChange={setConv} />
        <Slider label="Average order value" value={aov} min={500} max={100000} step={500} display={inr(aov)} onChange={setAov} />
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:max-xl:grid-cols-2">
        {[
          ["Leads / mo", String(leads), "text-brand-300"],
          ["Customers", String(customers), "text-mint"],
          ["Revenue", inrShort(revenue), "text-bone"],
          ["Return", `${roas}x`, "text-amber-300"],
        ].map(([l, v, c]) => (
          <div key={l} className="@container rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-dust">{l}</p>
            <p className={`display mt-1.5 text-2xl font-black tracking-[-0.04em] ${c} ${v.length > 5 ? "text-[min(1.5rem,21cqw)]" : ""}`}>{v}</p>
          </div>
        ))}
      </div>

      <p className="mt-5 text-[11px] leading-5 text-dust">
        Illustrative estimate only. Actual results depend on your offer, audience, competition, creative quality and how quickly your team responds.
      </p>

      <button onClick={() => openQuote({ service: "Lead Generation" })} className="btn-pill mt-5 h-13 w-full bg-brand text-sm text-white hover:bg-brand-600">
        Get a real plan for your business <Icon name="arrow-up-right" className="h-4 w-4" />
      </button>
    </div>
  );
};