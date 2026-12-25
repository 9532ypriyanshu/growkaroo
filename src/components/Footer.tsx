import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icon";
import { Logo } from "./Navbar";
import { SERVICES } from "../data/services";
import { BRAND, LOCATION } from "../data/site";
import { EMAIL, PHONE_DISPLAY, wa } from "../lib/format";

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Please enter a valid email address.");
      return;
    }
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Subscribe — Grow Karoo growth tips")}&body=${encodeURIComponent("Please add " + email + " to the monthly growth tips list.")}`;
    setStatus("Thanks! Your email app has opened — send it to confirm.");
    setEmail("");
  };

  return (
    <footer className="border-t border-white/10 bg-ink pt-16 sm:pt-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        {/* Giant wordmark */}
        <div className="overflow-hidden">
          <p className="display select-none text-center text-[clamp(3.2rem,15.2vw,15rem)] font-black leading-[0.82] tracking-[-0.06em] text-bone">
            grow<span className="text-brand">karoo</span>
          </p>
        </div>

        <div className="mt-12 grid gap-10 border-t border-white/10 pt-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-7 text-ash">
              A full-service digital growth agency for Indian businesses — websites, apps, SEO, social media, WhatsApp marketing, Meta ads,
              video &amp; photo production and graphic design, connected into one system.
            </p>
            <div className="mt-6 space-y-2.5 text-sm font-semibold text-bone">
              <a href="tel:+919532682449" className="flex items-center gap-2.5 hover:text-brand-300">
                <Icon name="phone" className="h-4 w-4 text-brand-300" /> {PHONE_DISPLAY}
              </a>
              <a href={wa("Hi Grow Karoo!")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-brand-300">
                <Icon name="message-circle" className="h-4 w-4 text-whatsapp" /> WhatsApp chat
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2.5 hover:text-brand-300">
                <Icon name="mail" className="h-4 w-4 text-brand-300" /> {EMAIL}
              </a>
              <p className="flex items-start gap-2.5 text-ash">
                <Icon name="map-pin" className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <span>
                  {LOCATION.base}{" "}
                  <span className="block text-xs text-dust">Serving {LOCATION.areas.slice(1).join(" · ")}</span>
                </span>
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2">
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/12 text-ash transition hover:border-brand hover:bg-brand hover:text-white"
              >
                <Icon name="instagram" className="h-4 w-4" />
              </a>
              <a
                href={wa("Hi Grow Karoo!")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/12 text-ash transition hover:border-whatsapp hover:bg-whatsapp hover:text-white"
              >
                <Icon name="message-circle" className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${EMAIL}`}
                aria-label="Email"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/12 text-ash transition hover:border-brand hover:bg-brand hover:text-white"
              >
                <Icon name="mail" className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="eyebrow text-dust">Services</h3>
            <div className="mt-4 space-y-2.5 text-sm font-semibold text-ash">
              {SERVICES.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="block transition hover:text-bone">
                  {s.shortName}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="eyebrow text-dust">Company</h3>
            <div className="mt-4 space-y-2.5 text-sm font-semibold text-ash">
              <Link to="/about" className="block hover:text-bone">About us</Link>
              <Link to="/work" className="block hover:text-bone">Our work</Link>
              <Link to="/reviews" className="block hover:text-bone">Client reviews</Link>
              <Link to="/tech" className="block hover:text-bone">Tech &amp; tools</Link>
              <Link to="/pricing" className="block hover:text-bone">Pricing &amp; estimator</Link>
              <Link to="/blog" className="block hover:text-bone">Blog &amp; guides</Link>
              <Link to="/faq" className="block hover:text-bone">FAQs</Link>
              <Link to="/careers" className="block hover:text-bone">Careers</Link>
              <Link to="/contact" className="block hover:text-bone">Contact</Link>
            </div>
          </div>

          <div>
            <h3 className="eyebrow text-dust">Free growth tips</h3>
            <p className="mt-4 text-sm leading-6 text-ash">One practical email a month on websites, SEO and ads. No spam.</p>
            <form onSubmit={subscribe} className="mt-4 space-y-2.5" noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your work email"
                className="field !py-3 text-sm"
              />
              <button type="submit" className="btn-pill h-12 w-full bg-brand text-sm text-white hover:bg-brand-600">
                Subscribe
              </button>
              {status && <p className="text-xs font-semibold text-ash">{status}</p>}
            </form>
            <div className="mt-6 rounded-2xl border border-white/10 p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-dust">Working hours</p>
              <p className="mt-2 text-sm font-semibold text-bone">{BRAND.hours}</p>
              <p className="mt-1 text-xs text-dust">Typical reply: {BRAND.responseTime}</p>
            </div>
          </div>
        </div>

        {/* Let the last row scroll clear of the fixed contact controls. */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-7 pb-38 text-xs font-semibold text-dust sm:flex-row sm:items-center sm:justify-between sm:pr-14 sm:pb-46">
          <p>© {new Date().getFullYear()} Grow Karoo. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="hover:text-ash">Privacy</Link>
            <Link to="/terms" className="hover:text-ash">Terms &amp; refunds</Link>
            <Link to="/faq" className="hover:text-ash">FAQs</Link>
            <span>{BRAND.hours}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};