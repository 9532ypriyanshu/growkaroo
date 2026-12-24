import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "./Icon";
import { SERVICES } from "../data/services";
import { EMAIL, PHONE_DISPLAY, wa } from "../lib/format";

type QuotePreset = { service?: string; plan?: string };

type Ctx = { openQuote: (preset?: QuotePreset) => void };

const QuoteContext = createContext<Ctx>({ openQuote: () => {} });

export const useQuote = () => useContext(QuoteContext);

const BUDGETS = ["Under ₹15,000", "₹15,000 – ₹30,000", "₹30,000 – ₹60,000", "₹60,000 – ₹1,00,000", "Above ₹1,00,000"];
const TIMELINES = ["Urgent — within 2 weeks", "This month", "Next 2–3 months", "Just exploring"];

export const QuoteProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState<QuotePreset>({});
  const [form, setForm] = useState({ name: "", phone: "", business: "", city: "", service: "", budget: "", timeline: "", message: "" });
  const [error, setError] = useState("");

  const openQuote = (p: QuotePreset = {}) => {
    setPreset(p);
    setForm((f) => ({ ...f, service: p.service || f.service, message: p.plan ? `Interested in: ${p.plan}` : f.message }));
    setError("");
    setOpen(true);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const compose = () =>
    [
      `Hi Grow Karoo, I need a consultation.`,
      ``,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.business && `Business: ${form.business}`,
      form.city && `City: ${form.city}`,
      form.service && `Service: ${form.service}`,
      form.budget && `Budget: ${form.budget}`,
      form.timeline && `Timeline: ${form.timeline}`,
      form.message && `Details: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");

  const submit = (mode: "whatsapp" | "email") => {
    if (!form.name.trim() || form.phone.trim().length < 8) {
      setError("Please enter your name and a valid phone number.");
      return;
    }
    const body = compose();
    if (mode === "whatsapp") {
      window.open(wa(body), "_blank", "noopener");
    } else {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("New enquiry — " + (form.service || "Grow Karoo"))}&body=${encodeURIComponent(body)}`;
    }
    setOpen(false);
  };

  return (
    <QuoteContext.Provider value={{ openQuote }}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-end justify-center bg-black/80 p-3 backdrop-blur-md sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Free consultation"
              className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-white/12 bg-coal p-6 sm:p-9"
            >
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-white/12 text-ash transition hover:bg-white/10 hover:text-bone"
              >
                <Icon name="x" className="h-4 w-4" />
              </button>

              <p className="eyebrow text-brand-300">Free consultation</p>
              <h3 className="section-title mt-3 text-3xl sm:text-4xl">
                Tell us what you <span className="serif-italic font-normal text-brand-300">need</span>
              </h3>
              <p className="mt-3 text-sm text-ash">
                Your enquiry opens in WhatsApp or your email app — you stay in control. Or call {PHONE_DISPLAY}.
              </p>

              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                <input className="field" placeholder="Your name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <input className="field" placeholder="Mobile / WhatsApp *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <input className="field" placeholder="Business name" value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} />
                <input className="field" placeholder="City (e.g. Lucknow)" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                <select className="field" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                  <option value="">Service required</option>
                  {preset.service && !SERVICES.some((s) => s.name === preset.service) && (
                    <option>{preset.service}</option>
                  )}
                  {SERVICES.map((s) => (
                    <option key={s.slug}>{s.name}</option>
                  ))}
                  <option>Website + Complete Marketing</option>
                  <option>Not sure — need guidance</option>
                </select>
                <select className="field" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}>
                  <option value="">Approximate budget</option>
                  {BUDGETS.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
                <select className="field sm:col-span-2" value={form.timeline} onChange={(e) => setForm({ ...form, timeline: e.target.value })}>
                  <option value="">Timeline</option>
                  {TIMELINES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                <textarea
                  className="field min-h-28 sm:col-span-2"
                  placeholder="Tell us about your business, goal and current challenge..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              {preset.plan && (
                <p className="mt-4 rounded-2xl border border-brand/40 bg-brand/10 px-4 py-3 text-xs font-semibold text-brand-300">
                  Selected plan: {preset.plan}
                </p>
              )}
              {error && <p className="mt-3 text-xs font-semibold text-red-400">{error}</p>}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => submit("whatsapp")} className="btn-pill h-14 flex-1 bg-whatsapp px-6 text-sm text-white">
                  <Icon name="message-circle" className="h-4 w-4" /> Send on WhatsApp
                </button>
                <button onClick={() => submit("email")} className="btn-pill h-14 flex-1 border border-white/15 bg-white/5 px-6 text-sm text-bone hover:bg-white/10">
                  <Icon name="mail" className="h-4 w-4" /> Send by email
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </QuoteContext.Provider>
  );
};