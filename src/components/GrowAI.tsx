import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "./Icon";
import { SERVICES } from "../data/services";
import { EMAIL, PHONE_DISPLAY, inr, wa } from "../lib/format";
import { answerGrowAI, buildGrowAIContext, type GrowAnswer } from "../lib/growai";

type Msg = { role: "bot" | "user"; text: string; slug?: string; linkLabel?: string };

const WELCOME: Msg = {
  role: "bot",
  text: `Namaste! Welcome to Grow Karoo.\nMain GrowAI hoon — aapka smart assistant hamari saari digital services ke liye.\n\nNeeche koi service pick karo, ya apna sawal English / Hinglish me type karo — pricing, timeline aur packages website ke listed rates ke hisaab se milenge. Koi invented price ya claim nahi, sirf official site data.`,
};

/**
 * GrowAI — sits directly above the WhatsApp button.
 * Default mode: answers locally from the website's own data files
 * (src/lib/growai.ts) — no backend, no API key, works on any static host.
 * Optional live-AI mode: calls the same-origin server endpoint /api/growai
 * (see api/growai.js + GROWAI-SETUP.md). The API key lives ONLY on the
 * server — it is never sent to, or exposed in, the browser.
 */
export const GrowAI = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [mode, setMode] = useState<"site" | "ai">("site");
  const [showSetup, setShowSetup] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const backendFailed = useRef(false);
  const location = useLocation();

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing, open, showSetup]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const pushBot = (a: GrowAnswer) =>
    setMessages((m) => [...m, { role: "bot", text: a.text, slug: a.slug, linkLabel: a.linkLabel }]);

  const send = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || typing) return;
    const history: Msg[] = [...messages, { role: "user", text }];
    setMessages(history);
    setInput("");
    setTyping(true);

    let answer: GrowAnswer = answerGrowAI(text);
    let usedAI = false;

    // Optional live-AI mode via our own server endpoint. If the endpoint
    // is not configured (no backend / no server key), we silently use the
    // local site-data engine above — answers stay accurate either way.
    if (!backendFailed.current) {
      try {
        const ctrl = new AbortController();
        const timer = window.setTimeout(() => ctrl.abort(), 7000);
        const res = await fetch("/api/growai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: history.slice(-8).map((m) => ({ role: m.role, text: m.text.slice(0, 600) })),
            context: buildGrowAIContext(),
          }),
          signal: ctrl.signal,
        });
        window.clearTimeout(timer);
        const ct = res.headers.get("content-type") || "";
        if (res.ok && ct.includes("application/json")) {
          const data = await res.json().catch(() => null);
          if (data?.configured && typeof data.answer === "string" && data.answer.trim()) {
            answer = { text: data.answer.trim() };
            usedAI = true;
            setMode("ai");
          } else {
            backendFailed.current = true;
          }
        } else {
          backendFailed.current = true;
        }
      } catch {
        backendFailed.current = true;
      }
    }

    window.setTimeout(() => {
      pushBot(answer);
      setTyping(false);
    }, usedAI ? 200 : 650);
  };

  const enquiryOnWhatsApp = () => {
    const chat = messages
      .filter((m) => m.role === "user")
      .map((m) => m.text)
      .slice(-5)
      .join("\n")
      .slice(0, 900);
    const msg = `Hi Grow Karoo, GrowAI chat se enquiry hai.${chat ? `\n\nMera sawal tha:\n${chat}` : ""}\n\nPlease mujhe sahi pricing aur next steps bata dijiye.`;
    window.open(wa(msg), "_blank", "noopener");
  };

  const chatStarted = messages.length > 1;

  return (
    <>
      {/* Launcher — directly above the WhatsApp button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open GrowAI chat"
          className="group fixed bottom-20 right-4 z-40 flex items-center gap-2.5 rounded-full border border-brand-300/40 bg-ink/90 py-2 pl-2 pr-4 shadow-2xl backdrop-blur-xl transition hover:-translate-y-1 hover:border-brand sm:bottom-[104px] sm:right-6 sm:py-2.5 sm:pl-2.5 sm:pr-5"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-white sm:h-11 sm:w-11" style={{ background: "linear-gradient(140deg,#2f8bff,#0961d8)" }}>
            <Icon name="sparkles" className="h-5 w-5" />
          </span>
          <span className="text-left">
            <span className="flex items-center gap-1.5 text-sm font-bold text-bone">
              GrowAI
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-mint" />
            </span>
            <span className="hidden text-[11px] text-dust sm:block">Ask services & prices</span>
          </span>
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            className="fixed bottom-[76px] right-3 z-50 flex h-[min(640px,calc(100dvh-96px))] w-[min(402px,calc(100vw-24px))] flex-col overflow-hidden rounded-[1.6rem] border border-white/15 bg-coal shadow-[0_32px_80px_rgba(0,0,0,0.65)] sm:bottom-[104px] sm:right-6"
            role="dialog"
            aria-label="GrowAI chat"
          >
            {/* Header */}
            <div className="relative shrink-0 px-5 pb-4 pt-5 text-white" style={{ background: "linear-gradient(140deg,#2f8bff 0%,#0961d8 58%,#083d8f 100%)" }}>
              <div className="flex items-start gap-3">
                <img src="/grow.png" alt="Grow Karoo" className="h-11 w-11 shrink-0 rounded-2xl bg-white object-contain p-1" />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 text-[15px] font-black leading-tight">
                    GrowAI <Icon name="sparkles" className="h-4 w-4" />
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[11px] font-semibold text-white/85">
                    <span className="live-dot h-1.5 w-1.5 rounded-full bg-mint" />
                    Online · growkaroo.in services & listed prices
                  </p>
                  <span className="mt-2 inline-flex rounded-full border border-white/30 bg-white/10 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider">
                    {mode === "ai" ? "AI via backend · grounded in site data" : "Official site-data mode"}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button onClick={enquiryOnWhatsApp} className="hidden items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-ink transition hover:bg-white/85 sm:inline-flex">
                    <Icon name="message-circle" className="h-3.5 w-3.5" /> Enquiry
                  </button>
                  <button onClick={() => setOpen(false)} aria-label="Close GrowAI" className="grid h-8 w-8 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25">
                    <Icon name="x" className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                  <div
                    className={
                      m.role === "user"
                        ? "max-w-[85%] whitespace-pre-line rounded-2xl rounded-br-md bg-brand px-4 py-3 text-[13px] leading-6 text-white"
                        : "max-w-[90%] whitespace-pre-line rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.06] px-4 py-3 text-[13px] leading-6 text-bone"
                    }
                  >
                    {m.text}
                    {m.slug && (
                      <Link
                        to={m.slug.startsWith("/") ? m.slug : `/services/${m.slug}`}
                        onClick={() => setOpen(false)}
                        className="mt-3 flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold text-brand-300 transition hover:bg-white/20"
                      >
                        {m.linkLabel || "View details"} <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}

              {/* All-services picker (before the chat gets going) */}
              {!chatStarted && (
                <div>
                  <p className="px-1 pb-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-dust">All services — tap for price & timeline</p>
                  <div className="flex flex-wrap gap-1.5">
                    {SERVICES.map((s) => (
                      <button key={s.slug} onClick={() => send(`${s.shortName} ki price aur timeline batao`)} className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold text-bone transition hover:border-brand hover:bg-brand/15">
                        <Icon name={s.icon} className="h-3.5 w-3.5 text-brand-300" />
                        {s.shortName}
                        <span className="font-mono text-[9px] text-dust">from {inr(s.startingAt)}</span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <button onClick={() => send("growth stacks aur combos ki price batao")} className="rounded-full border border-mint/40 bg-mint/10 px-3 py-1.5 text-[11px] font-semibold text-mint transition hover:bg-mint/20">Growth stacks & combos</button>
                    <button onClick={() => send("careers me kya hiring open hai?")} className="rounded-full border border-mint/40 bg-mint/10 px-3 py-1.5 text-[11px] font-semibold text-mint transition hover:bg-mint/20">Careers — 15% commission role</button>
                    <button onClick={() => send("contact number aur email batao")} className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold text-bone transition hover:border-brand">Contact / WhatsApp</button>
                  </div>
                </div>
              )}

              {typing && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.06] px-4 py-3.5" aria-label="GrowAI is typing">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-300" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-300 [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-300 [animation-delay:300ms]" />
                  </div>
                </div>
              )}

              {showSetup && (
                <div className="rounded-2xl border border-brand/30 bg-brand/[0.08] p-4 text-[12px] leading-6 text-ash">
                  <p className="font-bold text-bone">GrowAI backend setup — saaf shabdon me</p>
                  <p className="mt-1.5">
                    Abhi GrowAI <b className="text-bone">official site-data mode</b> me chal raha hai: jawab website ki apni services/prices files se aate hain. Iske liye <b className="text-bone">koi backend aur koi API key nahi chahiye</b> — static hosting par bhi chalega.
                  </p>
                  <p className="mt-1.5">
                    Live AI model (free open-source) chahiye to <b className="text-bone">backend endpoint <span className="font-mono">/api/growai</span></b> on karna hoga (Vercel function repo me included hai). API key sirf server env me rahegi — <b className="text-bone">browser me kabhi expose nahi hogi</b> (koi <span className="font-mono">VITE_</span> key nahi).
                  </p>
                  <p className="mt-1.5">Poori details <b className="text-bone">GROWAI-SETUP.md</b> me hain — updated project ZIP me included hai. Email: {EMAIL} · WhatsApp: {PHONE_DISPLAY}</p>
                  <a href="/downloads/growkaroo-updated.zip" download className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-2 text-[11px] font-bold text-white hover:bg-brand-600">
                    <Icon name="arrow-right" className="h-3.5 w-3.5" /> Download updated project ZIP
                  </a>
                  {location.pathname !== "/careers" && (
                    <Link to="/careers" onClick={() => setOpen(false)} className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-2 text-[11px] font-bold text-bone hover:bg-white/10">
                      Careers page
                    </Link>
                  )}
                </div>
              )}
            </div>

            {/* Quick services row (during chat) */}
            {chatStarted && (
              <div className="flex shrink-0 gap-1.5 overflow-x-auto px-4 pb-2">
                {SERVICES.map((s) => (
                  <button key={s.slug} onClick={() => send(`${s.shortName} ki price batao`)} className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold text-bone transition hover:border-brand hover:bg-brand/15">
                    <Icon name={s.icon} className="h-3.5 w-3.5 text-brand-300" /> {s.shortName} · {inr(s.startingAt)}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="shrink-0 border-t border-white/10 px-4 pb-4 pt-3"
            >
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about any service, price or timeline…"
                  aria-label="Ask GrowAI"
                  className="field !rounded-full !py-3 text-sm"
                />
                <button type="submit" aria-label="Send message" disabled={!input.trim() || typing} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-white transition hover:bg-brand-600 disabled:opacity-40" style={{ background: input.trim() ? "linear-gradient(140deg,#2f8bff,#0961d8)" : undefined }}>
                  <Icon name="send" className="h-4.5 w-4.5" />
                </button>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <p className="text-[10px] font-semibold text-dust">Powered by GrowAI · Answers from growkaroo.in — no invented prices</p>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => setShowSetup((v) => !v)} className="text-[10px] font-bold text-brand-300 underline-offset-2 hover:underline">
                    How AI works / backend setup
                  </button>
                  <button type="button" onClick={enquiryOnWhatsApp} className="inline-flex items-center gap-1 rounded-full bg-whatsapp px-2.5 py-1 text-[10px] font-bold text-white hover:brightness-105">
                    <Icon name="message-circle" className="h-3 w-3" /> WhatsApp enquiry
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
