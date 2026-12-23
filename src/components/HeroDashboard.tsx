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

const StatTile = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-2xl border border-white/10 bg-[#151515] p-3.5 sm:p-5">
    <p className="font-mono text-[9px] uppercase tracking-wider text-dust sm:text-[10px]">{label}</p>
    <p className="display mt-1 text-base font-black leading-tight text-bone sm:mt-1.5 sm:text-xl">{value}</p>
  </div>
);

const Panel = ({ id }: { id: TabId }) => {
  if (id === "website")
    return (
      <div className="space-y-3 sm:space-y-4">
        <div className="rounded-3xl bg-bone p-5 text-ink sm:p-7">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="ml-2 h-4 flex-1 rounded-full bg-ink/10" />
          </div>
          <div className="mt-5 sm:mt-7">
            <span className="rounded-full bg-ink px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-bone">Your business</span>
            <p className="display mt-3.5 text-[1.3rem] font-black leading-tight tracking-[-0.03em] sm:mt-4 sm:text-2xl">Clear services. One tap to call or WhatsApp.</p>
            <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
              <span className="rounded-full bg-brand px-4 py-2 text-[11px] font-bold text-white sm:px-5 sm:py-2.5 sm:text-xs">Get quote</span>
              <span className="rounded-full bg-whatsapp px-4 py-2 text-[11px] font-bold text-white sm:px-5 sm:py-2.5 sm:text-xs">WhatsApp</span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2 sm:mt-7 sm:gap-2.5">
              <span className="h-12 rounded-2xl bg-ink/10 sm:h-16" />
              <span className="h-12 rounded-2xl bg-ink/5 sm:h-16" />
              <span className="h-12 rounded-2xl bg-ink/10 sm:h-16" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          <StatTile label="PageSpeed" value="92" />
          <StatTile label="Mobile" value="100%" />
          <StatTile label="CTAs" value="6" />
        </div>
      </div>
    );

  if (id === "seo")
    return (
      <div className="space-y-3 sm:space-y-4">
        <div className="rounded-3xl border border-white/10 bg-[#141414] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-bone sm:text-sm">Organic impressions</p>
            <span className="font-mono text-[10px] uppercase tracking-wider text-mint">Monthly</span>
          </div>
          <div className="mt-5 flex h-28 items-end justify-between gap-2 sm:mt-6 sm:h-40">
            {[22, 30, 38, 52, 64, 78, 94].map((h, i) => (
              <span
                key={i}
                className={`chart-bar flex-1 rounded-t-lg ${i > 4 ? "bg-mint" : "bg-brand"}`}
                style={{ height: `${h}%`, animationDelay: `${i * 0.07}s` }}
              />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          <StatTile label="Clicks" value="↑" />
          <StatTile label="Top 10" value="Keywords" />
          <StatTile label="Local pack" value="Yes" />
        </div>
      </div>
    );

  if (id === "social")
    return (
      <div className="space-y-3 sm:space-y-4">
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          {[
            ["bg-brand", "Tips"],
            ["bg-mint", "Work"],
            ["bg-amber-400", "Offer"],
          ].map(([c, t]) => (
            <div key={t} className={`${c} flex h-32 flex-col justify-end rounded-3xl p-3.5 sm:h-40 sm:p-4`}>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink">{t}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          <StatTile label="Reach" value="↑" />
          <StatTile label="Saves" value="↑" />
          <StatTile label="DMs" value="Enquiries" />
        </div>
      </div>
    );

  if (id === "ads")
    return (
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center gap-3 rounded-3xl bg-brand p-4 sm:gap-3.5 sm:p-5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/15 text-white sm:h-11 sm:w-11">
            <Icon name="megaphone" className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-white sm:text-sm">Lead campaign — city radius</p>
            <p className="mt-0.5 font-mono text-[10px] text-white/75">Prospecting</p>
          </div>
          <span className="shrink-0 font-mono text-[10px] font-bold uppercase text-white">Live</span>
        </div>
        <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-[#141414] p-4 sm:gap-3.5 sm:p-5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#12305c] text-brand-300 sm:h-11 sm:w-11">
            <Icon name="repeat" className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-bone sm:text-sm">Retargeting — site visitors</p>
            <p className="mt-0.5 font-mono text-[10px] text-dust">Warm audience</p>
          </div>
          <span className="shrink-0 font-mono text-[10px] font-bold uppercase text-mint">Active</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          <StatTile label="Leads" value="Tracked" />
          <StatTile label="CPL" value="Optimised" />
          <StatTile label="Pixel" value="Active" />
        </div>
      </div>
    );

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="space-y-2.5 rounded-3xl border border-white/10 bg-[#141414] p-4 sm:p-5">
        <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-[#262626] p-3 text-xs leading-5 text-bone sm:p-3.5 sm:text-[13px]">Hi, I saw your website. Can I get a quote?</div>
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-whatsapp p-3 text-xs leading-5 text-white sm:p-3.5 sm:text-[13px]">
          Sure! Here is our brochure and price list. May I know your city?
        </div>
        <div className="max-w-[70%] rounded-2xl rounded-tl-sm bg-[#262626] p-3 text-xs leading-5 text-bone sm:p-3.5 sm:text-[13px]">Lucknow</div>
      </div>
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        <StatTile label="Read rate" value="High" />
        <StatTile label="Auto-reply" value="Instant" />
        <StatTile label="Opt-in" value="Yes" />
      </div>
    </div>
  );
};

export const HeroDashboard = () => {
  const [tab, setTab] = useState<TabId>("website");
  return (
    <div className="card-xl relative overflow-hidden p-5 shadow-[0_30px_80px_rgba(0,0,0,0.5)] sm:p-7 lg:p-9">
      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="eyebrow text-brand-300">Client growth dashboard</p>
            <p className="display mt-2 text-lg font-black leading-tight tracking-[-0.03em] text-bone sm:mt-2.5 sm:text-2xl">Website + Search + Social + Ads</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-mint/40 bg-[#0a2e26] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-mint sm:px-3.5">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-mint" /> Live
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              style={tab === t.id ? { background: "linear-gradient(90deg,#237ff5,#29c7a6)" } : undefined}
              className={`rounded-full px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider transition sm:px-5 sm:py-2.5 sm:text-[11px] ${
                tab === t.id ? "text-white shadow-lg shadow-brand/25" : "border border-white/12 bg-[#141414] text-dust hover:border-white/25 hover:text-bone"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <Panel id={tab} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4 sm:pt-5">
          <span className="flex items-center gap-2 text-[11px] font-semibold text-ash sm:text-xs">
            <span className="live-dot h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
            Monthly reporting on every engagement
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-dust sm:inline">Grow Karoo · Dashboard</span>
        </div>
      </div>
    </div>
  );
};
