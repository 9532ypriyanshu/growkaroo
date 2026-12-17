import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "./Icon";
import { SERVICES } from "../data/services";
import { WORK } from "../data/work";
import { POSTS } from "../data/posts";
import { FAQS } from "../data/faq";

type Entry = { title: string; sub: string; to: string; group: string };

export const SearchPalette = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const navigate = useNavigate();

  const entries: Entry[] = useMemo(
    () => [
      ...SERVICES.map((s) => ({ title: s.name, sub: s.tagline, to: `/services/${s.slug}`, group: "Service" })),
      ...WORK.map((w) => ({ title: w.client, sub: w.summary, to: `/work/${w.slug}`, group: "Case study" })),
      ...POSTS.map((p) => ({ title: p.title, sub: p.excerpt, to: `/blog/${p.slug}`, group: "Article" })),
      ...FAQS.map((f) => ({ title: f.q, sub: f.a, to: "/faq", group: "FAQ" })),
      { title: "Pricing & cost estimator", sub: "Packages, add-ons and a monthly lead estimator", to: "/pricing", group: "Page" },
      { title: "Contact Grow Karoo", sub: "WhatsApp, email, call booking", to: "/contact", group: "Page" },
      { title: "About the team", sub: "Who does the work", to: "/about", group: "Page" },
      { title: "Tech & tools", sub: "The stack we actually use", to: "/tech", group: "Page" },
      { title: "Careers", sub: "Open roles", to: "/careers", group: "Page" },
    ],
    [],
  );

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return entries.slice(0, 9);
    return entries.filter((e) => (e.title + " " + e.sub + " " + e.group).toLowerCase().includes(term)).slice(0, 12);
  }, [q, entries]);

  useEffect(() => setActive(0), [q]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((a) => Math.min(a + 1, results.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
      }
      if (e.key === "Enter" && results[active]) {
        navigate(results[active].to);
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, results, active, navigate, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-start justify-center bg-black/80 p-4 pt-20 backdrop-blur-md sm:pt-28"
        >
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/12 bg-coal"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <Icon name="search" className="h-5 w-5 text-dust" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search services, case studies, tools, FAQs, blog..."
                className="w-full bg-transparent text-sm font-semibold text-bone outline-none placeholder:text-dust"
              />
              <button onClick={onClose} className="rounded-full border border-white/12 px-2.5 py-1 font-mono text-[10px] text-dust hover:text-bone">
                ESC
              </button>
            </div>
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {results.length === 0 && <p className="p-6 text-center text-sm text-dust">No results for “{q}”.</p>}
              {results.map((r, i) => (
                <button
                  key={r.to + r.title}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => {
                    navigate(r.to);
                    onClose();
                  }}
                  className={`flex w-full items-start gap-3 rounded-2xl p-3.5 text-left transition ${i === active ? "bg-white/[0.08]" : ""}`}
                >
                  <span className="mt-0.5 rounded-full border border-white/12 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-dust">
                    {r.group}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold text-bone">{r.title}</span>
                    <span className="mt-0.5 block truncate text-xs text-dust">{r.sub}</span>
                  </span>
                  <Icon name="arrow-up-right" className="mt-1 h-4 w-4 shrink-0 text-dust" />
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-5 py-2.5 font-mono text-[10px] text-dust">
              <span>↑ ↓ navigate · Enter to open</span>
              <span>{results.length} results</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};