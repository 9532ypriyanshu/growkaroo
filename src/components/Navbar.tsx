import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "./Icon";
import { SERVICES } from "../data/services";
import { BRAND, NAV } from "../data/site";
import { PHONE_DISPLAY, wa } from "../lib/format";
import { useQuote } from "./QuoteContext";

export const Logo = ({ size = "md" }: { size?: "sm" | "md" | "lg" }) => {
  const dims = size === "sm" ? "h-9 w-9" : size === "lg" ? "h-12 w-12" : "h-10 w-10";
  const text = size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";
  return (
    <span className="flex items-center gap-2.5">
      <img src={BRAND.logoMark} alt="Grow Karoo" className={`${dims} rounded-xl object-contain`} />
      <span className={`display font-black tracking-[-0.04em] text-bone ${text}`}>
        {BRAND.wordmarkA}
        <span className="text-brand">{BRAND.wordmarkB}</span>
      </span>
    </span>
  );
};

export const Navbar = ({ onSearch }: { onSearch: () => void }) => {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      return localStorage.getItem("growkaroo-theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("growkaroo-theme", theme);
    } catch {}
  }, [theme]);
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastYRef = useRef(0);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { openQuote } = useQuote();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      // Hide on scroll down (past 160px, with a small dead-zone so it does
      // not flicker), show again on scroll up or near the top of the page.
      const last = lastYRef.current;
      if (y > 160 && y > last + 6) {
        setHidden(true);
        lastYRef.current = y;
      } else if (y < last - 6 || y <= 160) {
        setHidden(false);
        lastYRef.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setHidden(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 will-change-transform ${
        hidden && !mobileOpen && !servicesOpen ? "-translate-y-full" : "translate-y-0"
      } ${scrolled ? "border-b border-white/10 bg-ink/85 backdrop-blur-xl" : "border-b border-transparent bg-ink/40 backdrop-blur-sm"}`}
    >
      <nav className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-8">
        <Link to="/" aria-label="Grow Karoo home" className="shrink-0">
          <Logo />
        </Link>

        <div className="hidden shrink-0 items-center gap-0.5 min-[1240px]:flex">
          {NAV.map((item) =>
            item.hasMenu ? (
              <div key={item.to} className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-2 text-sm font-semibold transition xl:px-2.5 ${
                      isActive ? "bg-white/10 text-bone" : "text-ash hover:text-bone"
                    }`
                  }
                >
                  {item.label}
                  <Icon name="chevron-down" className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                </NavLink>
              </div>
            ) : item.to === "/careers" ? (
              <NavLink
                key={item.to}
                to={item.to}
                aria-label="Careers — we are hiring"
                className={({ isActive }) =>
                  `inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-2.5 py-2 text-sm font-bold transition xl:px-2.5 ${
                    isActive
                      ? "border-mint bg-mint/20 text-bone"
                      : "border-mint/45 bg-mint/[0.08] text-bone hover:border-mint hover:bg-mint/15"
                  }`
                }
              >
                <span className="live-dot h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                {item.label}
                <span className="hidden rounded-full bg-mint px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-ink xl:inline">
                  Hiring
                </span>
              </NavLink>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                aria-label={item.to === "/tech" ? "Tools & Technology" : undefined}
                className={({ isActive }) =>
                  `shrink-0 whitespace-nowrap rounded-full px-2 py-2 text-sm font-semibold transition xl:px-2.5 ${isActive ? "bg-white/10 text-bone" : "text-ash hover:text-bone"}`
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-ash transition hover:border-white/30 hover:text-bone"
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} className="h-[18px] w-[18px]" />
          </button>
          <button
            onClick={onSearch}
            aria-label="Search the site"
            className="hidden h-10 items-center gap-2 rounded-full border border-white/12 px-3.5 text-xs font-semibold text-ash transition hover:border-white/30 hover:text-bone xl:flex"
          >
            <Icon name="search" className="h-4 w-4" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="hidden rounded border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-dust min-[1400px]:inline">⌘K</kbd>
          </button>
          <button
            onClick={() => openQuote()}
            className="btn-pill hidden h-11 whitespace-nowrap bg-brand px-5 text-sm text-white hover:bg-brand-600 sm:inline-flex"
          >
            Get Free Consultation <Icon name="arrow-up-right" className="h-4 w-4" />
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/12 text-bone min-[1240px]:hidden"
          >
            <Icon name={mobileOpen ? "x" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Services mega menu */}
      <AnimatePresence>
        {servicesOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="hidden border-b border-white/10 bg-coal/95 backdrop-blur-xl min-[1240px]:block"
          >
            <div className="mx-auto grid max-w-[1400px] gap-6 px-8 py-8 lg:grid-cols-[1.75fr_1fr]">
              <div>
                <p className="eyebrow text-dust">Ten services — one connected system</p>
                <div className="mt-4 grid gap-1.5 sm:grid-cols-2">
                  {SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}`}
                      className="group flex items-start gap-3 rounded-2xl p-3 transition hover:bg-white/[0.06]"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/12 text-bone transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                        <Icon name={s.icon} className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-bone">{s.shortName}</span>
                        <span className="mt-0.5 block text-xs leading-5 text-dust">{s.tagline}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="card-brand flex flex-col justify-between p-7">
                <div>
                  <p className="eyebrow text-white/80">Not sure where to start?</p>
                  <h3 className="section-title mt-3 text-2xl">Take the 60-second service finder</h3>
                  <p className="mt-3 text-sm leading-6 text-white/80">
                    Answer four quick questions and get a recommended service stack with realistic pricing.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <Link to="/services" className="btn-pill h-11 bg-white px-5 text-sm text-ink">
                    Start the finder <Icon name="arrow-right" className="h-4 w-4" />
                  </Link>
                  <a
                    href={wa("Hi Grow Karoo, I need help choosing the right service.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill h-11 border border-white/30 px-5 text-sm text-white hover:bg-white/10"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
                <p className="mt-5 flex items-center gap-2 border-t border-white/20 pt-4 text-xs font-semibold text-white/90">
                  <Icon name="phone-call" className="h-4 w-4" /> Need help now? {PHONE_DISPLAY}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-[calc(100dvh-76px)] overflow-y-auto border-t border-white/10 bg-ink px-5 pb-24 pt-6 min-[1240px]:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV.map((item, i) => (
                <motion.div key={item.to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `display flex items-center gap-3 py-2 text-4xl font-black tracking-[-0.04em] ${isActive ? "text-brand" : "text-bone"}`
                    }
                  >
                    {item.label}
                    {item.to === "/careers" && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/45 bg-mint/[0.08] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-mint">
                        <span className="live-dot h-1.5 w-1.5 rounded-full bg-mint" /> Hiring
                      </span>
                    )}
                  </NavLink>
                </motion.div>
              ))}
            </div>

            <p className="eyebrow mt-8 text-dust">Services</p>
            <div className="mt-3 grid gap-1.5">
              {SERVICES.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="flex items-center gap-3 rounded-2xl border border-white/10 px-4 py-3">
                  <Icon name={s.icon} className="h-4 w-4 text-brand-300" />
                  <span className="text-sm font-semibold text-bone">{s.shortName}</span>
                  <Icon name="arrow-up-right" className="ml-auto h-4 w-4 text-dust" />
                </Link>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <a href="tel:+919532682449" className="btn-pill h-13 border border-white/15 text-sm text-bone">
                <Icon name="phone" className="h-4 w-4" /> Call
              </a>
              <a
                href={wa("Hi Grow Karoo, I want to discuss a project.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill h-13 bg-whatsapp text-sm text-white"
              >
                <Icon name="message-circle" className="h-4 w-4" /> WhatsApp
              </a>
            </div>

            <button onClick={toggleTheme} className="btn-pill mt-3 h-13 w-full border border-white/15 text-sm text-bone">
              <Icon name={theme === "dark" ? "sun" : "moon"} className="h-4 w-4 text-brand-300" />
              {theme === "dark" ? "Light mode" : "Dark mode"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};