import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { PHONE_DISPLAY, wa } from "../lib/format";

export const Floating = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop floating WhatsApp */}
      <a
        href={wa("Hi Grow Karoo, I want to discuss a project.")}
        target="_blank"
        rel="noopener noreferrer"
        className="group fixed bottom-6 right-6 z-40 hidden items-center gap-3 rounded-full border border-white/12 bg-coal py-2.5 pl-2.5 pr-5 shadow-2xl transition hover:-translate-y-1 hover:border-whatsapp lg:flex"
      >
        <span className="grid h-11 w-11 place-items-center rounded-full bg-whatsapp text-white">
          <Icon name="message-circle" className="h-5 w-5" />
        </span>
        <span>
          <span className="block text-xs font-bold text-bone">Discuss your project</span>
          <span className="block font-mono text-[10px] text-dust">WhatsApp {PHONE_DISPLAY}</span>
        </span>
      </a>

      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-[176px] right-6 z-40 hidden h-12 w-12 place-items-center rounded-full border border-white/15 bg-coal text-bone transition hover:border-brand hover:bg-brand sm:grid"
        >
          <Icon name="arrow-up" className="h-4 w-4" />
        </button>
      )}

      {/* Mobile sticky bar */}
      <div className="mobile-contact-bar fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-white/12 bg-ink/95 p-2.5 backdrop-blur-xl lg:hidden">
        <a href="tel:+919532682449" className="btn-pill h-12 border border-white/15 text-sm text-bone">
          <Icon name="phone-call" className="h-4 w-4 text-brand-300" /> Call now
        </a>
        <a
          href={wa("Hi Grow Karoo, I want to discuss a project.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pill h-12 bg-whatsapp text-sm text-white"
        >
          <Icon name="message-circle" className="h-4 w-4" /> WhatsApp
        </a>
      </div>
    </>
  );
};