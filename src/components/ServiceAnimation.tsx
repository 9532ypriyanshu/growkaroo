import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "./Icon";

/**
 * Per-service animated preview for service detail pages — modelled on the
 * reference video's looping mock-UI sequence (a prompt appears, a thinking
 * state, then the result highlights). Each service gets its own relevant
 * animation: AI-search answer for SEO, ad preview for Meta/Google Ads,
 * browser build for Web Development, phone screens for App/Social,
 * WhatsApp chat, video player, design canvas, growth dashboard and lead
 * funnel. Loops every ~4.6s; static final frame for reduced motion.
 * All copy is generic/illustrative — no client results are claimed.
 */

const TITLES: Record<string, string> = {
  seo: "AI Search",
  "meta-ads": "Ad Preview",
  "website-development": "Website Preview",
  "app-development": "App Preview",
  "social-media": "Social Feed",
  "whatsapp-marketing": "WhatsApp Chat",
  "video-photo-production": "Video Preview",
  "graphic-design": "Design Canvas",
  "digital-marketing": "Growth Dashboard",
  "lead-generation": "Lead Funnel",
};

const TypingDots = () => (
  <span className="flex items-center gap-1.5 px-1 py-1" aria-hidden="true">
    {[0, 1, 2].map((i) => (
      <span key={i} className="h-2 w-2 animate-pulse rounded-full bg-brand-300" style={{ animationDelay: `${i * 0.18}s` }} />
    ))}
  </span>
);

const fadeUp = (show: boolean) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: show ? 1 : 0, y: show ? 0 : 12 },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
});

function SeoAnim({ step }: { step: number }) {
  return (
    <div className="space-y-3">
      <motion.div {...fadeUp(step >= 0)} className="ml-auto w-fit max-w-[82%] rounded-2xl rounded-br-md bg-brand px-4 py-2.5 text-[13px] font-semibold text-white sm:text-sm">
        Who&apos;s a good service provider near me?
      </motion.div>
      {step === 1 && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="w-fit rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.06] px-3 py-2">
          <TypingDots />
        </motion.div>
      )}
      {step >= 2 && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="space-y-2.5">
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-300">
            <Icon name="sparkles" className="h-3.5 w-3.5 text-mint" /> AI Overview
          </p>
          <div className="rounded-2xl border border-mint/50 bg-mint/[0.08] p-3.5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mint font-mono text-[11px] font-black text-ink">1</span>
              <p className="text-sm font-bold text-bone">A trusted local business</p>
              <span className="ml-auto flex gap-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Icon key={i} name="star" className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                ))}
              </span>
            </div>
            <p className="mt-2 text-xs leading-5 text-ash">Clear services, reviews and contact details — easy to find and easy to reach.</p>
          </div>
          <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 opacity-70">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 font-mono text-[11px] font-black text-ash">2</span>
            <span className="h-2.5 w-40 rounded-full bg-white/15" />
          </div>
        </motion.div>
      )}
    </div>
  );
}

function AdsAnim({ step }: { step: number }) {
  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <span className="rounded-full bg-brand px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Meta Ads</span>
        <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ash">Google Ads</span>
      </div>
      <motion.div {...fadeUp(true)} className="overflow-hidden rounded-2xl border border-white/12 bg-[#141414]">
        <div className="relative h-24 bg-gradient-to-br from-[#237ff5] via-[#4a3aff] to-[#ec4899] sm:h-28">
          <span className="absolute left-3 top-3 rounded-full bg-black/35 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-white">Sponsored</span>
          <span className="absolute bottom-3 left-3 right-3 text-sm font-black leading-snug text-white sm:text-base">Your offer, in front of the right people</span>
        </div>
        <div className="flex items-center gap-4 px-4 py-2.5 text-[11px] font-semibold text-ash">
          <span className="flex items-center gap-1.5"><Icon name="star" className="h-3.5 w-3.5 fill-amber-300 text-amber-300" /> Like</span>
          <span className="flex items-center gap-1.5"><Icon name="message-circle" className="h-3.5 w-3.5" /> Comment</span>
          <span className="flex items-center gap-1.5"><Icon name="share-2" className="h-3.5 w-3.5" /> Share</span>
          <span className="ml-auto rounded-full bg-brand px-3 py-1 text-[10px] font-bold text-white">Learn more</span>
        </div>
      </motion.div>
      {step >= 2 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="flex items-center gap-3 rounded-2xl border border-mint/40 bg-mint/[0.08] px-4 py-3">
          <Icon name="check-circle-2" className="h-5 w-5 shrink-0 text-mint" />
          <p className="text-xs font-bold text-bone sm:text-sm">Lead captured — ready to follow up on WhatsApp</p>
        </motion.div>
      )}
    </div>
  );
}

function WebsiteAnim({ step }: { step: number }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0a0a0a]">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 h-4 flex-1 rounded-full bg-white/[0.06]" />
      </div>
      <div className="space-y-3 p-4 sm:p-5">
        <motion.div {...fadeUp(step >= 0)} className="flex items-center justify-between">
          <span className="h-3.5 w-20 rounded-full bg-bone" />
          <span className="flex gap-1.5">
            <span className="h-2.5 w-8 rounded-full bg-white/20" />
            <span className="h-2.5 w-8 rounded-full bg-white/20" />
            <span className="h-2.5 w-10 rounded-full bg-brand" />
          </span>
        </motion.div>
        {step >= 1 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-2">
            <span className="block h-4 w-3/4 rounded-full bg-bone" />
            <span className="block h-4 w-1/2 rounded-full bg-bone/70" />
            <span className="block h-2.5 w-2/3 rounded-full bg-white/20" />
          </motion.div>
        )}
        {step >= 2 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="grid grid-cols-3 gap-2.5 pt-1">
            <span className="h-16 rounded-xl bg-gradient-to-br from-[#237ff5] to-[#29c7a6] sm:h-20" />
            <span className="h-16 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#ec4899] sm:h-20" />
            <span className="h-16 rounded-xl bg-gradient-to-br from-[#f59e0b] to-[#f97316] sm:h-20" />
          </motion.div>
        )}
        {step >= 3 && (
          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-1.5 text-xs font-bold text-mint">
            <Icon name="check-circle-2" className="h-4 w-4" /> PageSpeed 85+ target · mobile-first build
          </motion.p>
        )}
      </div>
    </div>
  );
}

function PhoneAnim({ step, children }: { step: number; children: React.ReactNode }) {
  void step;
  return (
    <div className="mx-auto w-[190px] rounded-[1.8rem] border border-white/20 bg-[#0a0a0a] p-2 shadow-2xl sm:w-[210px]">
      <div className="relative overflow-hidden rounded-[1.45rem] bg-[#111111]">
        <span className="absolute left-1/2 top-1.5 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-white/25" />
        {children}
      </div>
    </div>
  );
}

function AppAnim({ step }: { step: number }) {
  return (
    <PhoneAnim step={step}>
      <div className="h-[210px] p-3.5 pt-6 sm:h-[225px]">
        {step === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2.5">
            <span className="block h-3 w-20 rounded-full bg-bone" />
            <span className="block h-9 rounded-xl bg-gradient-to-r from-[#237ff5] to-[#29c7a6]" />
            <div className="grid grid-cols-2 gap-2">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="h-14 rounded-xl bg-white/[0.07]" />
              ))}
            </div>
          </motion.div>
        )}
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }} className="space-y-2.5">
            <span className="block h-3 w-24 rounded-full bg-bone" />
            {[0, 1, 2].map((i) => (
              <span key={i} className="flex items-center gap-2 rounded-xl bg-white/[0.06] p-2.5">
                <span className="h-7 w-7 shrink-0 rounded-lg bg-brand/40" />
                <span className="h-2.5 flex-1 rounded-full bg-white/20" />
              </span>
            ))}
          </motion.div>
        )}
        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }} className="space-y-2.5">
            <span className="block h-16 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#ec4899]" />
            <span className="block h-3 w-2/3 rounded-full bg-bone" />
            <span className="block h-2.5 w-full rounded-full bg-white/20" />
            <span className="block h-8 rounded-full bg-brand text-center text-[11px] font-bold leading-8 text-white">Book now</span>
          </motion.div>
        )}
        {step >= 3 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }} className="flex h-full flex-col items-center justify-center gap-2.5 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-mint/15">
              <Icon name="check" className="h-7 w-7 text-mint" />
            </span>
            <p className="text-sm font-bold text-bone">Done</p>
            <p className="text-[11px] leading-4 text-dust">Booking confirmed in the app</p>
          </motion.div>
        )}
      </div>
    </PhoneAnim>
  );
}

function SocialAnim({ step }: { step: number }) {
  const tiles = [
    { label: "Tips", cls: "from-[#237ff5] to-[#29c7a6]" },
    { label: "New work", cls: "from-[#8b5cf6] to-[#ec4899]" },
    { label: "Offer", cls: "from-[#f59e0b] to-[#f97316]" },
    { label: "Behind the scenes", cls: "from-[#06b6d4] to-[#237ff5]" },
  ];
  return (
    <PhoneAnim step={step}>
      <div className="h-[210px] overflow-hidden p-3 pt-6 sm:h-[225px]">
        <motion.div animate={{ y: -step * 86 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="space-y-2.5">
          {tiles.map((t) => (
            <div key={t.label} className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
              <span className={`block h-12 rounded-lg bg-gradient-to-br ${t.cls}`} />
              <span className="mt-2 block h-2.5 w-3/4 rounded-full bg-bone/80" />
              <span className="mt-1.5 block h-2 w-1/2 rounded-full bg-white/20" />
              <span className="mt-2 flex items-center gap-3 text-ash">
                <Icon name="star" className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                <Icon name="message-circle" className="h-3.5 w-3.5" />
                <Icon name="share-2" className="h-3.5 w-3.5" />
              </span>
              <p className="mt-1.5 text-[10px] font-bold text-bone">{t.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </PhoneAnim>
  );
}

function WhatsAppAnim({ step }: { step: number }) {
  return (
    <div className="space-y-2.5">
      <motion.div {...fadeUp(step >= 0)} className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-tr-sm bg-[#075e54] px-3.5 py-2.5 text-[13px] font-semibold text-white">
        Hi, can I get a quote?
      </motion.div>
      {step === 1 && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="w-fit rounded-2xl rounded-tl-sm bg-[#262626] px-3 py-2">
          <TypingDots />
        </motion.div>
      )}
      {step >= 2 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="ml-auto w-fit max-w-[85%]">
          <div className="rounded-2xl rounded-tr-sm bg-[#075e54] px-3.5 py-2.5 text-[13px] leading-5 text-white">
            Sure! Here is our catalogue and price list.
            <span className="mt-1 flex items-center justify-end text-[10px] text-white/70">
              <Icon name="check" className="h-3 w-3" />
              <Icon name="check" className="-ml-2 h-3 w-3" />
            </span>
          </div>
          {step >= 3 && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-2 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#141414] p-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-whatsapp/20 text-whatsapp">
                <Icon name="layout-template" className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-bone">Catalogue.pdf</p>
                <p className="text-[10px] text-dust">Tap to open · Auto-reply sent</p>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}

function VideoAnim({ step }: { step: number }) {
  return (
    <div className="space-y-3">
      <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#237ff5] via-[#4a3aff] to-[#ec4899] sm:h-36">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-black/40 backdrop-blur-sm">
          <span className="ml-1 block h-0 w-0 border-y-[9px] border-l-[15px] border-y-transparent border-l-white" />
        </span>
        <span className="absolute left-3 top-3 rounded-full bg-black/35 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-white">Reel · Ad film</span>
        <span className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
          <motion.span className="block h-full bg-mint" animate={{ width: `${25 + step * 25}%` }} transition={{ duration: 0.5, ease: "easeOut" }} />
        </span>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {["from-[#237ff5] to-[#29c7a6]", "from-[#8b5cf6] to-[#ec4899]", "from-[#f59e0b] to-[#f97316]", "from-[#06b6d4] to-[#237ff5]"].map((cls, i) => (
          <span
            key={i}
            className={`h-12 rounded-xl bg-gradient-to-br ${cls} transition ring-2 ${step >= i ? "ring-white/70" : "ring-transparent"}`}
          />
        ))}
      </div>
    </div>
  );
}

function DesignAnim({ step }: { step: number }) {
  const pop = (show: boolean, delay = 0) => ({
    initial: { opacity: 0, scale: 0.7 },
    animate: { opacity: show ? 1 : 0, scale: show ? 1 : 0.7 },
    transition: { duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] as const },
  });
  return (
    <div className="relative flex h-[190px] items-center justify-center sm:h-[205px]">
      <span className="absolute inset-4 rounded-2xl border border-dashed border-white/20 bg-white/[0.03]" />
      <motion.span {...pop(step >= 0)} className="absolute left-[16%] top-[18%] h-14 w-14 rounded-full bg-gradient-to-br from-[#237ff5] to-[#29c7a6] sm:h-16 sm:w-16" />
      <motion.span {...pop(step >= 1, 0.05)} className="absolute right-[18%] top-[24%] h-12 w-24 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#ec4899] sm:h-14 sm:w-28" />
      <motion.span {...pop(step >= 2, 0.05)} className="absolute bottom-[20%] left-[24%] space-y-1.5">
        <span className="block h-3 w-36 rounded-full bg-bone sm:w-44" />
        <span className="block h-2.5 w-24 rounded-full bg-white/30" />
      </motion.span>
      {step >= 3 && (
        <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="absolute bottom-[8%] right-[14%] flex gap-1.5">
          {["#237ff5", "#29c7a6", "#f59e0b", "#ec4899", "#f3f0ea"].map((c) => (
            <span key={c} className="h-5 w-5 rounded-full border border-white/30" style={{ background: c }} />
          ))}
        </motion.span>
      )}
    </div>
  );
}

function FunnelAnim({ step }: { step: number }) {
  const stages = [
    { icon: "megaphone", label: "Ad click" },
    { icon: "layout-template", label: "Landing page" },
    { icon: "message-circle", label: "WhatsApp reply" },
    { icon: "clipboard-list", label: "Lead sheet" },
  ];
  return (
    <div className="space-y-2">
      {stages.map((s, i) => (
        <motion.div
          key={s.label}
          animate={{ opacity: step >= i ? 1 : 0.35, x: step >= i ? 0 : 10 }}
          transition={{ duration: 0.35 }}
          className={`flex items-center gap-3 rounded-2xl border px-4 py-2.5 ${step >= i ? "border-mint/50 bg-mint/[0.08]" : "border-white/10 bg-white/[0.03]"}`}
        >
          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${step >= i ? "bg-mint/20 text-mint" : "bg-white/[0.06] text-ash"}`}>
            <Icon name={s.icon} className="h-4 w-4" />
          </span>
          <p className="text-xs font-bold text-bone sm:text-sm">{s.label}</p>
          {step > i && <Icon name="check" className="ml-auto h-4 w-4 text-mint" />}
        </motion.div>
      ))}
    </div>
  );
}

function DashboardAnim({ step }: { step: number }) {
  const tiles = [
    { icon: "search", label: "Search" },
    { icon: "share-2", label: "Social" },
    { icon: "megaphone", label: "Ads" },
    { icon: "message-circle", label: "WhatsApp" },
  ];
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-2.5">
        {tiles.map((t, i) => (
          <motion.div
            key={t.label}
            animate={{ scale: step === i ? 1.06 : 1, opacity: step >= i ? 1 : 0.45 }}
            transition={{ duration: 0.35 }}
            className={`rounded-2xl border p-3 text-center ${step === i ? "border-brand/60 bg-brand/15" : "border-white/10 bg-white/[0.03]"}`}
          >
            <Icon name={t.icon} className={`mx-auto h-5 w-5 ${step === i ? "text-brand-300" : "text-ash"}`} />
            <p className="mt-1.5 text-[10px] font-bold text-bone">{t.label}</p>
          </motion.div>
        ))}
      </div>
      <svg viewBox="0 0 300 70" className="h-16 w-full" aria-hidden="true">
        <motion.path
          d="M6 62 L70 48 L130 54 L190 30 L250 34 L294 10"
          fill="none"
          stroke="#29c7a6"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: step >= 2 ? 1 : 0.15 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
        <motion.path
          d="M6 62 L70 48 L130 54 L190 30 L250 34 L294 10 L294 70 L6 70 Z"
          fill="rgba(35,127,245,0.14)"
          initial={{ opacity: 0 }}
          animate={{ opacity: step >= 2 ? 1 : 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        />
      </svg>
    </div>
  );
}

function GenericAnim({ step }: { step: number }) {
  return (
    <div className="flex h-[190px] items-end justify-center gap-3 sm:h-[205px]">
      {[35, 55, 45, 70, 60, 88, 100].map((h, i) => (
        <motion.span
          key={i}
          animate={{ height: `${Math.max(22, h - (step === 3 ? 0 : 12))}%` }}
          transition={{ duration: 0.5, delay: i * 0.05 }}
          className={`w-9 rounded-t-lg ${i > 4 ? "bg-mint" : "bg-brand"}`}
        />
      ))}
    </div>
  );
}

export const ServiceAnimation = ({ slug }: { slug: string }) => {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? 3 : 0);

  useEffect(() => {
    if (reduce) {
      setStep(3);
      return;
    }
    const id = window.setInterval(() => setStep((s) => (s + 1) % 4), 1150);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#0d0d0d] shadow-2xl">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate text-xs font-bold text-bone">{TITLES[slug] ?? "Service Preview"}</span>
        <span className="ml-auto flex shrink-0 items-center gap-1.5 rounded-full border border-mint/30 bg-mint/10 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-mint">
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-mint" /> Live preview
        </span>
      </div>
      <div className="min-h-[205px] p-4 sm:min-h-[220px] sm:p-5">
        {slug === "seo" && <SeoAnim step={step} />}
        {slug === "meta-ads" && <AdsAnim step={step} />}
        {slug === "website-development" && <WebsiteAnim step={step} />}
        {slug === "app-development" && <AppAnim step={step} />}
        {slug === "social-media" && <SocialAnim step={step} />}
        {slug === "whatsapp-marketing" && <WhatsAppAnim step={step} />}
        {slug === "video-photo-production" && <VideoAnim step={step} />}
        {slug === "graphic-design" && <DesignAnim step={step} />}
        {slug === "digital-marketing" && <DashboardAnim step={step} />}
        {slug === "lead-generation" && <FunnelAnim step={step} />}
        {!TITLES[slug] && <GenericAnim step={step} />}
      </div>
      <p className="border-t border-white/[0.06] px-4 py-2 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-dust sm:text-[10px]">
        Illustrative animation — not a client result
      </p>
    </div>
  );
};
