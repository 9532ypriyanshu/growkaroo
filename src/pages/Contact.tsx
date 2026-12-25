import { useState } from "react";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { PageHero, SectionHead } from "../components/Bits";
import { SERVICES } from "../data/services";
import { LOCATION, BRAND } from "../data/site";
import { EMAIL, PHONE_DISPLAY, wa } from "../lib/format";

const SLOTS = ["10:00 AM", "11:30 AM", "02:00 PM", "04:00 PM", "05:30 PM"];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", business: "", city: "", service: "", budget: "", timeline: "", message: "" });
  const [status, setStatus] = useState("");
  const [slot, setSlot] = useState(SLOTS[0]);
  const [date, setDate] = useState("");
  const [callForm, setCallForm] = useState({ name: "", phone: "", topic: "" });
  const [callStatus, setCallStatus] = useState("");
  const [cb, setCb] = useState({ name: "", phone: "", time: "Call me today" });
  const [cbStatus, setCbStatus] = useState("");

  const compose = () =>
    [
      "Hi Grow Karoo, I have a requirement.",
      "",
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
      setStatus("Please enter your name and a valid 10-digit number.");
      return;
    }
    const body = compose();
    if (mode === "whatsapp") window.open(wa(body), "_blank", "noopener");
    else window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("New enquiry — " + (form.service || "Grow Karoo"))}&body=${encodeURIComponent(body)}`;
    setStatus("Your enquiry has been opened — send it to reach us.");
  };

  const bookCall = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callForm.name.trim() || callForm.phone.trim().length < 8) {
      setCallStatus("Please add your name and number.");
      return;
    }
    const msg = `Hi Grow Karoo, I would like to book a 30-minute call.\n\nDate: ${date || "Flexible"}\nTime: ${slot} IST\nName: ${callForm.name}\nPhone: ${callForm.phone}\nTopic: ${callForm.topic || "General consultation"}`;
    window.open(wa(msg), "_blank", "noopener");
    setCallStatus("WhatsApp opened with your slot details — send to confirm.");
  };

  const requestCallback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cb.name.trim() || cb.phone.trim().length < 8) {
      setCbStatus("Please add your name and number.");
      return;
    }
    window.open(wa(`Hi Grow Karoo, please call me back.\n\nName: ${cb.name}\nPhone: ${cb.phone}\nWhen: ${cb.time}`), "_blank", "noopener");
    setCbStatus("WhatsApp opened — send to request your callback.");
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let’s talk about{" "}<span className="serif-italic font-normal text-brand-300">your business</span>
          </>
        }
        sub="Free 30-minute growth consultation plus a website & SEO audit for new clients. No obligation, no pressure."
        chips={[`Call ${PHONE_DISPLAY}`, EMAIL, BRAND.hours]}
      />

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
          {/* Left column */}
          <div className="space-y-4">
            <a href="tel:+919532682449" className="card-xl flex items-center gap-4 p-6 transition hover:border-brand">
              <span className="grid h-13 w-13 shrink-0 place-items-center rounded-full bg-brand text-white">
                <Icon name="phone-call" className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dust">Call directly</p>{" "}
                <p className="display mt-1 text-xl font-black tracking-[-0.03em] text-bone">{PHONE_DISPLAY}</p>
              </div>
            </a>{" "}

            <a
              href={wa("Hi Grow Karoo, I want to discuss a project.")}
              target="_blank"
              rel="noopener noreferrer"
              className="card-xl flex items-center gap-4 p-6 transition hover:border-whatsapp"
            >
              <span className="grid h-13 w-13 shrink-0 place-items-center rounded-full bg-whatsapp text-white">
                <Icon name="message-circle" className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dust">WhatsApp chat</p>{" "}
                <p className="display mt-1 text-xl font-black tracking-[-0.03em] text-bone">{PHONE_DISPLAY}</p>
              </div>
            </a>{" "}

            <a href={`mailto:${EMAIL}`} className="card-xl flex items-center gap-4 p-6 transition hover:border-brand">
              <span className="grid h-13 w-13 shrink-0 place-items-center rounded-full border border-white/15 text-brand-300">
                <Icon name="mail" className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dust">Email</p>{" "}
                <p className="display mt-1 truncate text-lg font-black tracking-[-0.03em] text-bone">{EMAIL}</p>
              </div>
            </a>{" "}

            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Grow Karoo on Instagram — @growkaroo.in"
              className="card-xl group flex items-center gap-4 p-6 transition hover:border-[#e1306c]"
            >
              <span
                className="grid h-13 w-13 shrink-0 place-items-center rounded-full text-white shadow-lg"
                style={{ background: "linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)", boxShadow: "0 10px 26px rgba(238,42,123,0.35)" }}
              >
                <Icon name="instagram" className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dust">Instagram</p>{" "}
                <p className="display mt-1 truncate text-lg font-black tracking-[-0.03em] text-bone">@growkaroo.in</p>
              </div>
              <Icon name="arrow-up-right" className="ml-auto h-5 w-5 shrink-0 text-dust transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ee2a7b]" />
            </a>{" "}

            <a
              href="https://www.facebook.com/share/1D3F3jpynH/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Grow Karoo on Facebook"
              className="card-xl group flex items-center gap-4 p-6 transition hover:border-[#1877f2]"
            >
              <span className="grid h-13 w-13 shrink-0 place-items-center rounded-full bg-[#1877f2] text-white shadow-lg shadow-[#1877f2]/35">
                <Icon name="facebook" className="h-5 w-5 fill-current" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dust">Facebook</p>{" "}
                <p className="display mt-1 truncate text-lg font-black tracking-[-0.03em] text-bone">{BRAND.name}</p>
              </div>
              <Icon name="arrow-up-right" className="ml-auto h-5 w-5 shrink-0 text-dust transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1877f2]" />
            </a>{" "}

            <div className="card-xl p-7">
              <h3 className="display text-lg font-black tracking-[-0.03em] text-bone">Working hours</h3>{" "}
              <dl className="mt-4 space-y-2.5 text-sm font-semibold text-ash">
                <div className="flex flex-wrap justify-between gap-x-3 gap-y-1"><dt>Monday – Saturday</dt>{" "}<dd className="text-bone">10:00 AM – 7:00 PM IST</dd></div>{" "}
                <div className="flex flex-wrap justify-between gap-x-3 gap-y-1"><dt>Sunday</dt>{" "}<dd className="text-bone">Closed</dd></div>{" "}
                <div className="flex flex-wrap justify-between gap-x-3 gap-y-1"><dt>Typical response</dt>{" "}<dd className="text-mint">{BRAND.responseTime}</dd></div>
              </dl>{" "}
              <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-6 text-dust">{LOCATION.note}</p>{" "}
            </div>

            <div className="card-xl p-7">
              <p className="eyebrow text-brand-300">Where we work</p>{" "}
              <p className="display mt-3 text-xl font-black tracking-[-0.03em] text-bone">{LOCATION.base}</p>{" "}
              <div className="mt-4 flex flex-wrap gap-2">
                {LOCATION.areas.map((a) => (
                  <span key={a} className="rounded-full border border-white/12 px-3 py-1.5 text-xs font-semibold text-ash">{a}{" "}</span>
                ))}
              </div>
            </div>

            <div className="card-brand p-7">
              <h3 className="display text-lg font-black tracking-[-0.03em] text-white">Prefer we call you?</h3>{" "}
              <form onSubmit={requestCallback} className="mt-4 space-y-3" noValidate>
                <input className="field !border-white/25 !bg-white/10 !text-white placeholder:!text-white/60" placeholder="Your name" value={cb.name} onChange={(e) => setCb({ ...cb, name: e.target.value })} />
                <input className="field !border-white/25 !bg-white/10 !text-white placeholder:!text-white/60" placeholder="Mobile / WhatsApp number" value={cb.phone} onChange={(e) => setCb({ ...cb, phone: e.target.value })} />
                <select className="field !border-white/25 !bg-white/10 !text-white" value={cb.time} onChange={(e) => setCb({ ...cb, time: e.target.value })}>
                  <option>Call me today</option>{" "}
                  <option>Call me tomorrow</option>{" "}
                  <option>Call me this week</option>{" "}
                  <option>Message on WhatsApp instead</option>
                </select>{" "}
                <button type="submit" className="btn-pill h-12 w-full bg-ink text-sm text-bone">
                  Request callback{" "}
                </button>
                {cbStatus && <p className="text-xs font-semibold text-white/90">{cbStatus}</p>}
              </form>
            </div>
          </div>

          {/* Right column: main form */}
          <div className="card-xl p-6 sm:p-10">
            <p className="eyebrow text-brand-300">Free consultation</p>{" "}
            <h2 className="section-title mt-3">Send your <span className="heading-accent">requirement</span></h2>{" "}
            <p className="mt-3 text-sm leading-6 text-ash">Your enquiry opens in WhatsApp or your email app — you stay in control.</p>{" "}

            <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
              <input className="field" placeholder="Your name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input className="field" placeholder="Mobile / WhatsApp *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <input className="field" placeholder="Business name" value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} />
              <input className="field" placeholder="City (e.g. Lucknow)" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              <select className="field" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                <option value="">Service required *</option>{" "}
                {SERVICES.map((s) => (
                  <option key={s.slug} value={s.name}>{s.name}{" "}</option>
                ))}
                <option>Website + Complete Marketing</option>{" "}
                <option>Not sure — need guidance</option>
              </select>{" "}
              <select className="field" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}>
                <option value="">Approximate budget</option>{" "}
                <option>Under ₹15,000</option>{" "}
                <option>₹15,000 – ₹30,000</option>{" "}
                <option>₹30,000 – ₹60,000</option>{" "}
                <option>₹60,000 – ₹1,00,000</option>{" "}
                <option>Above ₹1,00,000</option>
              </select>{" "}
              <select className="field sm:col-span-2" value={form.timeline} onChange={(e) => setForm({ ...form, timeline: e.target.value })}>
                <option value="">Timeline</option>{" "}
                <option>Urgent — within 2 weeks</option>{" "}
                <option>This month</option>{" "}
                <option>Next 2–3 months</option>{" "}
                <option>Just exploring</option>
              </select>
              <textarea className="field min-h-32 sm:col-span-2" placeholder="Tell us about your business, goal and current challenge..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </div>

            {status && <p className="mt-4 text-xs font-semibold text-mint">{status}</p>}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => submit("whatsapp")} className="btn-pill h-14 flex-1 bg-whatsapp px-6 text-sm text-white">
                <Icon name="send" className="h-4 w-4" /> Send on WhatsApp
              </button>
              <button onClick={() => submit("email")} className="btn-pill h-14 flex-1 border border-white/15 bg-white/[0.04] px-6 text-sm text-bone hover:bg-white/10">
                <Icon name="mail" className="h-4 w-4" /> Send by email{" "}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Book a call */}
      <section id="book-call" className="border-y border-white/10 bg-coal py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-8">
          <Reveal>
            <SectionHead align="center" eyebrow="Book a call" title={<>Pick a slot that <span className="serif-italic font-normal text-brand-300">suits you</span></>} sub="30 minutes, no obligation. We will review your current online presence and suggest the highest-return next step." />
          </Reveal>
          <Reveal className="mt-10">
            <form onSubmit={bookCall} className="card-xl p-6 sm:p-9" noValidate>
              {" "}<label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-dust">Preferred date</label>{" "}
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="field mt-2" />

              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-dust">Preferred time (IST)</p>{" "}
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-5">
                {SLOTS.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setSlot(t)}
                    className={`rounded-2xl border px-3 py-3 text-xs font-bold transition ${
                      slot === t ? "border-brand bg-brand text-white" : "border-white/12 text-ash hover:border-white/30"
                    }`}
                  >
                    {t}{" "}
                  </button>
                ))}
              </div>

              <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                <input className="field" placeholder="Your name *" value={callForm.name} onChange={(e) => setCallForm({ ...callForm, name: e.target.value })} />
                <input className="field" placeholder="Mobile / WhatsApp *" value={callForm.phone} onChange={(e) => setCallForm({ ...callForm, phone: e.target.value })} />
                <input className="field sm:col-span-2" placeholder="What should we prepare for? (e.g. website for my clinic, SEO audit)" value={callForm.topic} onChange={(e) => setCallForm({ ...callForm, topic: e.target.value })} />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button type="submit" className="btn-pill h-14 bg-brand px-7 text-sm text-white hover:bg-brand-600">
                  <Icon name="calendar-check" className="h-4 w-4" /> Confirm slot on WhatsApp
                </button>
                {callStatus && <p className="text-xs font-semibold text-mint">{callStatus}</p>}
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}