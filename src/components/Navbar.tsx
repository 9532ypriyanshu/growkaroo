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
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastYRef = useRef(0);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const hideServices = useRef<number | undefined>(undefined);
  const location = useLocation();
  const home = location.pathname === "/";
  const { openQuote } = useQuote();

  const enterServices = () => {
    window.clearTimeout(hideServices.current);
    setServicesOpen(true);
  };

  // Allow the pointer to cross the gap between the link and the panel.
  const leaveServices = () => {
    window.clearTimeout(hideServices.current);
    hideServices.current = window.setTimeout(() => setServicesOpen(false), 220);
  };

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      // Keep the glass bar over the retreating hero, then release it at the preview.
      const threshold = home ? window.innerHeight * 0.8 : 160;
      setScrolled(y > 16);
      const last = lastYRef.current;
      if (y > threshold && y > last + 6) {
        setHidden(true);
        lastYRef.current = y;
      } else if (y < last - 6 || y <= threshold) {
        setHidden(false);
        lastYRef.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setHidden(false);
    return () => window.clearTimeout(hideServices.current);
  }, [location.key]);

  useEffect(() => {
    if (!mobileOpen && !servicesOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      setServicesOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen, servicesOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-3 transition-all duration-300 will-change-transform sm:px-5 ${
        hidden && !mobileOpen && !servicesOpen ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav
        className={`mx-auto mt-3 flex h-16 max-w-[1400px] items-center justify-between gap-4 rounded-full border border-white/15 bg-ink/80 px-4 shadow-[0_10px_35px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-shadow duration-300 sm:mt-4 sm:px-6 ${
          scrolled ? "shadow-[0_18px_50px_rgba(0,0,0,0.5)]" : ""
        }`}
      >
        <Link to="/" aria-label="Grow Karoo home" className="shrink-0">
          <Logo />
        </Link>

        <div className="hidden shrink-0 items-center gap-0.5 min-[1240px]:flex">
          {NAV.map((item) =>
            item.hasMenu ? (
              <div key={item.to} className="relative" onMouseEnter={enterServices} onMouseLeave={leaveServices}>
                <NavLink
                  to={item.to}
                  aria-expanded={servicesOpen}
                  className={({ isActive }) =>
                    `flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-2 text-sm font-semibold transition min-[1350px]:px-2.5 ${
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
                  `shrink-0 whitespace-nowrap rounded-full px-2 py-2 text-sm font-semibold transition min-[1350px]:px-2.5 ${isActive ? "bg-white/10 text-bone" : "text-ash hover:text-bone"}`
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={onSearch}
            aria-label="Search the site"
            className="hidden h-10 w-10 items-center justify-center gap-2 rounded-full border border-white/12 text-xs font-semibold text-ash transition hover:border-white/30 hover:text-bone min-[1240px]:flex min-[1350px]:w-auto min-[1350px]:px-3.5"
          >
            <Icon name="search" className="h-4 w-4" />
            <span className="hidden min-[1350px]:inline">Search</span>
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
            aria-expanded={mobileOpen}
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
            onMouseEnter={enterServices}
            onMouseLeave={leaveServices}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-3 hidden max-h-[calc(100dvh-108px)] overflow-y-auto overscroll-contain rounded-[2rem] border border-white/12 bg-coal/95 shadow-2xl backdrop-blur-xl min-[1240px]:block lg:mx-auto lg:max-w-[1400px]"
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
                  <h3 className="section-title mt-3">Take the 60-second <span className="heading-accent">service finder</span></h3>
                  <p className="mt-3 text-sm leading-6 text-white/80">
                    Answer four quick questions and get a recommended service stack with realistic pricing.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <Link to="/services#finder" className="btn-pill h-11 bg-white px-5 text-sm text-ink">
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
            className="mx-3 mb-3 mt-3 h-[calc(100dvh-112px)] overflow-y-auto rounded-[2rem] border border-white/12 bg-ink px-5 pb-24 pt-6 shadow-2xl min-[1240px]:hidden"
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

          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};