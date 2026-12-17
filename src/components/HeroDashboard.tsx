import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "./Icon";

const TABS = [
  { id: "website", label: "Website" },
  { id: "seo", label: "SEO" },
  { id: "social", label: "Social" },
  { id: "ads", label: "Ads" },
  { id: "whatsapp", label: "WhatsApp" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const Panel = ({ id }: { id: TabId }) => {
  if (id === "website")
    return (
      <div className="space-y-3">
        <div className="rounded-3xl bg-bone p-5 text-ink">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="ml-2 h-4 flex-1 rounded-full bg-ink/10" />
          </div>
          <div className="mt-5">
            <span className="rounded-full bg-ink px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-bone">Your business</span>
            <p className="display mt-3 text-xl font-black leading-tight tracking-[-0.03em]">Clear services. One tap to call or WhatsApp.</p>
            <div className="mt-4 flex gap-2">
              <span className="rounded-full bg-brand px-4 py-2 text-[11px] font-bold text-white">Get quote</span>
              <span className="rounded-full bg-whatsapp px-4 py-2 text-[11px] font-bold text-white">WhatsApp</span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              <span className="h-12 rounded-2xl bg-ink/10" />
              <span className="h-12 rounded-2xl bg-ink/5" />
              <span className="h-12 rounded-2xl bg-ink/10" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            ["PageSpeed", "92"],
            ["Mobile", "100%"],
            ["CTAs", "6"],
          ].map(([l, v]) => (
            <div key={l} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-dust">{l}</p>
              <p className="display mt-1 text-lg font-black text-bone">{v}</p>
            </div>
          ))}
        </div>
      </div>
    );

  if (id === "seo")
    return (
      <div className="space-y-3">
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-bone">Organic impressions</p>
            <span className="font-mono text-[10px] uppercase tracking-wider text-mint">Monthly</span>
          </div>
          <div className="mt-5 flex h-28 items-end justify-between gap-2">
            {[22, 30, 38, 52, 64, 78, 94].map((h, i) => (
              <span
                key={i}
                className={`chart-bar flex-1 rounded-t-lg ${i > 4 ? "bg-mint" : "bg-brand"}`}
                style={{ height: `${h}%`, animationDelay: `${i * 0.07}s` }}
              />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            ["Clicks", "↑"],
            ["Top 10", "Keywords"],
            ["Local pack", "Yes"],
          ].map(([l, v]) => (
            <div key={l} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-dust">{l}</p>
              <p className="display mt-1 text-lg font-black text-bone">{v}</p>
            </div>
          ))}
        </div>
      </div>
    );

  if (id === "social")
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-3">
          {[
            ["bg-brand", "Tips"],
            ["bg-mint", "Work"],
            ["bg-amber-400", "Offer"],
          ].map(([c, t]) => (
            <div key={t} className={`${c} flex h-28 flex-col justify-end rounded-3xl p-3.5`}>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink">{t}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            ["Reach", "↑"],
            ["Saves", "↑"],
            ["DMs", "Enquiries"],
          ].map(([l, v]) => (
            <div key={l} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-dust">{l}</p>
              <p className="display mt-1 text-lg font-black text-bone">{v}</p>
            </div>
          ))}
        </div>
      </div>
    );

  if (id === "ads")
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-3 rounded-3xl bg-brand p-4">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/15 text-white">
            <Icon name="megaphone" className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-white">Lead campaign — city radius</p>
            <p className="font-mono text-[10px] text-white/75">Prospecting</p>
          </div>
          <span className="font-mono text-[10px] font-bold uppercase text-white">Live</span>
        </div>
        <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-white/[0.04] p-4">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand/20 text-brand-300">
            <Icon name="repeat" className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-bone">Retargeting — site visitors</p>
            <p className="font-mono text-[10px] text-dust">Warm audience</p>
          </div>
          <span className="font-mono text-[10px] font-bold uppercase text-mint">Active</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            ["Leads", "Tracked"],
            ["CPL", "Optimised"],
            ["Pixel", "Active"],
          ].map(([l, v]) => (
            <div key={l} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-dust">{l}</p>
              <p className="display mt-1 text-lg font-black text-bone">{v}</p>
            </div>
          ))}
        </div>
      </div>
    );

  return (
    <div className="space-y-3">
      <div className="space-y-2 rounded-3xl border border-white/10 bg-white/[0.04] p-4">
        <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-white/10 p-3 text-xs text-bone">Hi, I saw your website. Can I get a quote?</div>
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-whatsapp p-3 text-xs text-white">
          Sure! Here is our brochure and price list. May I know your city?
        </div>
        <div className="max-w-[70%] rounded-2xl rounded-tl-sm bg-white/10 p-3 text-xs text-bone">Lucknow</div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[
          ["Read rate", "High"],
          ["Auto-reply", "Instant"],
          ["Opt-in", "Yes"],
        ].map(([l, v]) => (
          <div key={l} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-dust">{l}</p>
            <p className="display mt-1 text-lg font-black text-bone">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const HeroDashboard = () => {
  const [tab, setTab] = useState<TabId>("website");
  return (
    <div className="card-xl relative overflow-hidden p-5 sm:p-7">
      <div className="grain absolute inset-0 opacity-50" />
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="eyebrow text-brand-300">Client growth dashboard</p>
            <p className="display mt-2 text-lg font-black tracking-[-0.03em] text-bone">Website + Search + Social + Ads</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/30 bg-mint/10 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-mint">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-mint" /> Live
          </span>
        </div>

        <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                tab === t.id ? "bg-brand text-white" : "border border-white/12 text-dust hover:text-bone"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-5">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
              <Panel id={tab} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};