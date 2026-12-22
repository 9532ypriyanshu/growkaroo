import { useMemo, useState } from "react";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { PageHero, CtaBand } from "../components/Bits";
import { ROLES } from "../data/company";
import { SERVICES } from "../data/services";
import { EMAIL, PHONE_DISPLAY, inr, wa } from "../lib/format";

const CITIES = ["Lucknow", "Kanpur", "Raebareli", "Lalganj"];
const COMMISSION_PCT = 15;

const pkgPrice = (slug: string, name: string) =>
  SERVICES.find((s) => s.slug === slug)?.packages.find((p) => p.name === name)?.price ?? 0;

const EXAMPLES = [
  { label: "Starter Website", detail: "Website package · one-time", price: pkgPrice("website-development", "Starter Website") },
  { label: "Business Website", detail: "Website package · one-time", price: pkgPrice("website-development", "Business Website") },
  { label: "MVP App", detail: "App package · one-time", price: pkgPrice("app-development", "MVP App") },
];

const APPLY_CITIES = [...CITIES, "Other (UP / India)"];
const BACKGROUNDS = [
  "Fresher — eager to learn",
  "Some sales / business-development experience",
  "Working professional / freelancer",
  "Business owner with a strong network",
];

export default function Careers() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", city: "", area: "", background: "", about: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  const [deal, setDeal] = useState(29999);

  const commission = useMemo(() => Math.round((deal * COMMISSION_PCT) / 100), [deal]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const applyNow = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 3) errs.name = "Please enter your full name.";
    if (form.phone.replace(/[^0-9]/g, "").length < 10) errs.phone = "Please enter a valid 10-digit mobile / WhatsApp number.";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = "Please enter a valid email, or leave it blank.";
    if (!form.city) errs.city = "Please select your city / location.";
    if (form.about.trim().length < 10) errs.about = "Tell us a little about yourself (at least a short line).";
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus("");
      return;
    }
    const lines = [
      "Hi Grow Karoo, I want to apply for the Business Development Executive role.",
      "",
      `Full Name: ${form.name.trim()}`,
      `Mobile / WhatsApp: ${form.phone.trim()}`,
      form.email.trim() && `Email: ${form.email.trim()}`,
      `City / Location: ${form.city}${form.area.trim() ? ` (${form.area.trim()})` : ""} — Uttar Pradesh, India`,
      form.background && `Background: ${form.background}`,
      `Role: Business Development Executive — Freelance (15% commission per completed project)`,
      "",
      `About Myself: ${form.about.trim()}`,
      "",
      "Please let me know the next steps.",
    ].filter(Boolean) as string[];
    window.open(wa(lines.join("\n")), "_blank", "noopener");
    setStatus(`WhatsApp opened on ${PHONE_DISPLAY} with all your details — bas message bhej dijiye. Hum wahi se baat aage badhayenge.`);
  };

  return (
    <>
      <PageHero
        eyebrow="We're hiring"
        title={
          <>
            Current hiring at <span className="serif-italic font-normal text-brand-300">Grow Karoo</span>
          </>
        }
        sub="Right now we are actively hiring for Business Development Executive. Other department roles are currently closed."
        chips={["1 open role", "15% commission per completed project", "Lucknow · Kanpur · Raebareli · Lalganj, UP, India", "Freelance · Flexible hours"]}
      />

      <section id="open-role" className="mx-auto max-w-[1400px] scroll-mt-28 px-4 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          {/* Left: the one open role */}
          <Reveal>
            <div className="card-xl h-full p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-mint/40 bg-mint/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-mint">
                  <span className="live-dot h-1.5 w-1.5 rounded-full bg-mint" /> Active role
                </span>
                <span className="rounded-full border border-brand-300/40 bg-brand/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-brand-300">
                  15% commission per completed project
                </span>
              </div>

              <h2 className="display mt-6 text-4xl font-black leading-[0.95] tracking-[-0.035em] text-bone sm:text-5xl">
                Business Development
                <br />
                Executive
              </h2>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-dust">Freelance Growth Partner · 15% commission per completed project</p>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-dust">
                    <Icon name="map-pin" className="h-3.5 w-3.5 text-brand-300" /> Location
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-bone">Lucknow, Kanpur,<br />Raebareli, Lalganj</p>
                  <p className="text-xs text-dust">Uttar Pradesh, India</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-dust">
                    <Icon name="clock" className="h-3.5 w-3.5 text-brand-300" /> Work style
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-bone">Freelance</p>
                  <p className="text-xs text-dust">Flexible hours · remote-friendly</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-dust">
                    <Icon name="trending-up" className="h-3.5 w-3.5 text-brand-300" /> Earnings
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-bone">15% commission</p>
                  <p className="text-xs text-dust">On every completed project you bring</p>
                </div>
              </div>

              <h3 className="display mt-9 text-xl font-black tracking-[-0.02em] text-bone">About the role</h3>
              <p className="mt-3 text-sm leading-7 text-ash">
                We are looking for motivated, well-connected people who enjoy talking to business owners — clinics, coaching institutes,
                startups and local businesses. You introduce clients who need a website, app, digital marketing or video editing — our
                engineering &amp; design team handles demos, proposals and delivery. Every time a deal closes and the project is completed,
                you earn 15% of the project value.
              </p>

              <h3 className="display mt-9 text-xl font-black tracking-[-0.02em] text-bone">How the 15% commission works — real examples</h3>
              <p className="mt-1.5 text-xs leading-5 text-dust">Examples use the actual packages listed on our Pricing page. Commission figures are rounded.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {EXAMPLES.map((ex) => (
                  <div key={ex.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-sm font-bold text-bone">{ex.label}</p>
                    <p className="mt-0.5 text-[11px] text-dust">{ex.detail}</p>
                    <p className="mt-2 font-mono text-[11px] text-ash">Deal: {inr(ex.price)}</p>
                    <p className="mt-1 text-base font-black text-mint">You earn {inr(Math.round((ex.price * COMMISSION_PCT) / 100))}</p>
                  </div>
                ))}
              </div>

              {/* Commission calculator */}
              <div className="mt-5 rounded-2xl border border-mint/25 bg-mint/[0.05] p-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-mint">Commission calculator (15%)</p>
                    <p className="mt-1.5 text-sm text-ash">Project / deal value: <span className="font-bold text-bone">{inr(deal)}</span></p>
                  </div>
                  <p className="text-right">
                    <span className="block text-[11px] font-semibold text-dust">Your estimated commission</span>
                    <span className="display text-3xl font-black tracking-[-0.03em] text-mint">{inr(commission)}</span>
                  </p>
                </div>
                <input
                  type="range"
                  min={5000}
                  max={150000}
                  step={1000}
                  value={deal}
                  onChange={(e) => setDeal(Number(e.target.value))}
                  aria-label="Project deal value in rupees"
                  className="mt-4 w-full accent-[#29c7a6]"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-dust">
                  <span>{inr(5000)}</span>
                  <span>{inr(150000)}</span>
                </div>
                <p className="mt-3 text-[11px] leading-5 text-dust">Estimate sirf 15% ka hisaab hai — exact deal value aur payout process WhatsApp par team ke saath confirm hoga.</p>
              </div>

              <div className="mt-9 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="display text-lg font-black tracking-[-0.02em] text-bone">What you will do</h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-6 text-ash">
                    <li className="flex gap-2.5"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-mint" />Apne sheher ke business owners se Grow Karoo ki services par baat karna</li>
                    <li className="flex gap-2.5"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-mint" />Website, app, marketing ya video editing chahiye wale clients ko introduce karna</li>
                    <li className="flex gap-2.5"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-mint" />Requirement ki details hamari team tak sahi tarike se pahunchana</li>
                    <li className="flex gap-2.5"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-mint" />Demo / quotation calls ke liye coordination me team ki madad karna</li>
                  </ul>
                </div>
                <div>
                  <h3 className="display text-lg font-black tracking-[-0.02em] text-bone">Who should apply</h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-6 text-ash">
                    <li className="flex gap-2.5"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-mint" />Lucknow, Kanpur, Raebareli ya Lalganj me based ho</li>
                    <li className="flex gap-2.5"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-mint" />Business owners se araam se baat kar sakte ho aur follow-up kar sakte ho</li>
                    <li className="flex gap-2.5"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-mint" />Apne contacts / network ko honestly samjha sakte ho</li>
                    <li className="flex gap-2.5"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-mint" />Is page par koi fix experience criteria listed nahi hai — form me apne baare me sach me likho</li>
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: apply form -> WhatsApp */}
          <Reveal delay={0.08}>
            <form id="apply" onSubmit={applyNow} noValidate className="card-xl scroll-mt-28 p-7 sm:p-9">
              <p className="eyebrow text-brand-300">Apply directly</p>
              <h2 className="display mt-3 text-3xl font-black tracking-[-0.03em] text-bone">We will get back to you.</h2>
              <p className="mt-2 text-sm leading-6 text-ash">Tell us about yourself and what you bring to our table. No resume upload needed — form bharo, details WhatsApp par bhej do.</p>

              <label className="mt-6 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-dust" htmlFor="career-role">Applying for</label>
              <div className="mt-2 flex items-center justify-between gap-3 rounded-2xl border border-mint/35 bg-mint/[0.08] px-4 py-3.5">
                <span className="text-sm font-bold text-bone">Business Development Executive · Freelance</span>
                <span className="shrink-0 rounded-full bg-mint px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-ink">Open</span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-dust" htmlFor="cand-name">Full name *</label>
                  <input id="cand-name" className="field mt-2" placeholder="e.g. Rahul Sharma" value={form.name} onChange={set("name")} />
                  {errors.name && <p className="mt-1.5 text-xs font-semibold text-red-300">{errors.name}</p>}
                </div>
                <div>
                  <label className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-dust" htmlFor="cand-phone">Mobile / WhatsApp number *</label>
                  <input id="cand-phone" className="field mt-2" placeholder="9876543210" inputMode="tel" value={form.phone} onChange={set("phone")} />
                  {errors.phone && <p className="mt-1.5 text-xs font-semibold text-red-300">{errors.phone}</p>}
                </div>
                <div>
                  <label className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-dust" htmlFor="cand-email">Email address</label>
                  <input id="cand-email" className="field mt-2" placeholder="you@email.com" type="email" value={form.email} onChange={set("email")} />
                  {errors.email && <p className="mt-1.5 text-xs font-semibold text-red-300">{errors.email}</p>}
                </div>
                <div>
                  <label className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-dust" htmlFor="cand-city">City / Location *</label>
                  <select id="cand-city" className="field mt-2" value={form.city} onChange={set("city")}>
                    <option value="">Select your city</option>
                    {APPLY_CITIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  {errors.city && <p className="mt-1.5 text-xs font-semibold text-red-300">{errors.city}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-dust" htmlFor="cand-area">Area / mohalla (optional)</label>
                  <input id="cand-area" className="field mt-2" placeholder="e.g. Hazratganj, Lucknow" value={form.area} onChange={set("area")} />
                </div>
                <div className="sm:col-span-2">
                  <label className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-dust" htmlFor="cand-bg">Your background</label>
                  <select id="cand-bg" className="field mt-2" value={form.background} onChange={set("background")}>
                    <option value="">Select one (optional)</option>
                    {BACKGROUNDS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-dust" htmlFor="cand-about">
                    <span>About yourself *</span>
                    <span className="normal-case tracking-normal text-dust">{form.about.length} chars</span>
                  </label>
                  <textarea
                    id="cand-about"
                    className="field mt-2 min-h-28 resize-y"
                    maxLength={600}
                    placeholder="Tell us about yourself — your background, communication strengths, city, sales or networking experience, and why you want to join…"
                    value={form.about}
                    onChange={set("about")}
                  />
                  {errors.about && <p className="mt-1.5 text-xs font-semibold text-red-300">{errors.about}</p>}
                </div>
              </div>

              <button type="submit" className="btn-pill mt-6 h-14 w-full bg-whatsapp text-sm text-white hover:brightness-105">
                <Icon name="send" className="h-4 w-4" /> Send Application on WhatsApp
              </button>
              <p className="mt-3 text-center text-xs leading-5 text-dust">
                Submit karne par {PHONE_DISPLAY} par WhatsApp message khulega — upar ki saari details usi me bhar jayengi. Bas send kar dijiye.
              </p>
              {status && <p className="mt-3 rounded-2xl border border-mint/30 bg-mint/10 p-3.5 text-xs font-semibold leading-5 text-mint">{status}</p>}
              <p className="mt-4 border-t border-white/10 pt-4 text-xs text-dust">
                Prefer email? <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Application — Business Development Executive")}`} className="font-semibold text-brand-300 hover:underline">{EMAIL}</a> par subject “Application — Business Development Executive” ke saath bhejo.
              </p>
            </form>
          </Reveal>
        </div>

        {/* Closed roles */}
        <Reveal delay={0.05}>
          <div className="card-xl mt-6 flex flex-col gap-4 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="display text-xl font-black tracking-[-0.02em] text-bone">Other department roles</h2>
              <p className="mt-1 text-sm text-ash">{"Right now we are actively hiring for Business Development Executive only. Other departments are currently closed — jab koi role khulega, yahi page update hoga."}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {ROLES.map((r) => (
                  <span key={r.t} className="inline-flex items-center gap-2 rounded-full border border-white/12 px-3.5 py-1.5 text-xs font-semibold text-dust">
                    {r.t}
                    <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-dust">Closed</span>
                  </span>
                ))}
              </div>
            </div>
            <a href="#apply" className="btn-pill h-12 shrink-0 border border-white/20 px-6 text-sm text-bone hover:border-mint hover:bg-mint/10">
              Apply for the open role <Icon name="arrow-up-right" className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        {/* GrowAI + ZIP / setup */}
        <Reveal delay={0.05}>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="card-xl p-7 sm:p-8">
              <p className="eyebrow text-brand-300">GrowAI chatbot</p>
              <h2 className="display mt-3 text-2xl font-black tracking-[-0.025em] text-bone">Sawaal? GrowAI se poochho — WhatsApp icon ke upar.</h2>
              <p className="mt-2.5 text-sm leading-7 text-ash">
                Is website par har page ke bottom-right me, WhatsApp button ke thik upar <b className="text-bone">GrowAI</b> hai. Ye saari
                services dikhata hai aur jawab sirf website ke listed prices, timelines aur FAQs se deta hai — koi price ya claim invent nahi karta.
              </p>
              <p className="mt-2.5 text-sm leading-7 text-ash">
                Default me ye <b className="text-bone">official site-data mode</b> me chalta hai (koi backend/key nahi chahiye). Free open-source
                live AI model ke liye server endpoint <span className="font-mono text-[13px] text-brand-300">/api/growai</span> repo me included hai —
                API key sirf server par rahegi, browser me kabhi expose nahi hogi. Poora setup <span className="font-mono text-[13px] text-brand-300">GROWAI-SETUP.md</span> me hai.
              </p>
            </div>
            <div className="card-brand relative overflow-hidden p-7 sm:p-8">
              <p className="eyebrow text-white/80">Updated project</p>
              <h2 className="display mt-3 text-2xl font-black tracking-[-0.025em] text-white">Download the updated project ZIP</h2>
              <p className="mt-2.5 text-sm leading-7 text-white/85">
                Isi updated codebase ka ZIP — Careers page, navbar link, 15% commission form aur GrowAI chatbot ke saath. Original website aur
                design waise ke waise hain; <span className="font-mono text-[13px]">node_modules</span> aur build files ZIP me shamil nahi hain.
              </p>
              <a href="/downloads/growkaroo-updated.zip" download className="btn-pill mt-5 h-12 bg-white px-6 text-sm text-ink hover:bg-white/85">
                <Icon name="arrow-up-right" className="h-4 w-4" /> Download growkaroo-updated.zip
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <CtaBand title="Questions about the role?" sub={`WhatsApp ${PHONE_DISPLAY} par “Business Development Executive” likh kar bhej do — team details confirm karke batayegi. Ya GrowAI chatbot se services aur prices poochh sakte ho.`} />
    </>
  );
}
