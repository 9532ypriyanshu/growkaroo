import { Fragment, isValidElement, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icon";
import type { Service, ServicePackage } from "../data/types";
import type { Work } from "../data/work";
import type { Review } from "../data/reviews";
import { inr, wa } from "../lib/format";
import { useQuote } from "./QuoteContext";

/* ------------------------------------------------------------------ */

// Keep authored emphasis and animated words intact. Split plain titles at a phrase boundary.
export function HeadingText({ children }: { children: ReactNode }) {
  const text = isValidElement<{ children: ReactNode }>(children) && children.type === Fragment
    ? children.props.children : children;
  if (typeof text !== "string" || !text.includes(" ")) return children;
  const words = text.split(" ");
  const boundary = words.findIndex((word, i) => i > 0 && (/[:—]$/.test(words[i - 1]) || /^\([^)]*$/.test(word)));
  const split = boundary > 0 ? boundary : Math.ceil(words.length / 2);
  return <>{words.slice(0, split).join(" ")} <span className="heading-accent">{words.slice(split).join(" ")}</span></>;
}

export const SectionHead = ({
  eyebrow,
  title,
  sub,
  align = "left",
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  align?: "left" | "center";
  light?: boolean;
}) => (
  <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-4xl"}>
    <p className={`eyebrow ${light ? "text-white/70" : "text-brand-300"}`}>{eyebrow}</p>{" "}
    <h2 className={`section-title mt-4 text-[clamp(2.1rem,5.2vw,4.3rem)] ${light ? "text-white" : "text-bone"}`}><HeadingText>{title}</HeadingText></h2>{" "}
    {sub && <p className={`mt-5 max-w-2xl text-base leading-7 ${align === "center" ? "mx-auto" : ""} ${light ? "text-white/80" : "text-ash"}`}>{sub}</p>}
  </div>
);

export const Marquee = ({ items }: { items: { label: string; to: string }[] }) => (
  <div className="overflow-hidden">
    <div className="marquee-track whitespace-nowrap">
      {[...items, ...items].map(({ label, to }, i) => (
        <span key={i} className="flex shrink-0 items-center" aria-hidden={i >= items.length || undefined}>
          <Link to={to} tabIndex={i >= items.length ? -1 : undefined}>{label}</Link>
        </span>
      ))}
    </div>
  </div>
);

export const Stars = ({ rating, size = "h-4 w-4" }: { rating: number; size?: string }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        if (i < full) return <Icon key={i} name="star" className={`${size} fill-amber-400 text-amber-400`} />;
        if (i === full && half) return <Icon key={i} name="star-half" className={`${size} fill-amber-400 text-amber-400`} />;
        return <Icon key={i} name="star" className={`${size} text-white/15`} />;
      })}
    </span>
  );
};

export const Accordion = ({ items, defaultOpen = 0 }: { items: { q: string; a: string }[]; defaultOpen?: number }) => {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className="space-y-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className={`overflow-hidden rounded-[1.75rem] border transition-colors ${
              isOpen ? "border-white/25 bg-graphite" : "border-white/10 bg-coal hover:border-white/20"
            }`}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 p-6 text-left sm:p-7"
            >
              <span className="copy-title text-lg leading-snug tracking-[-0.03em] sm:text-xl"><HeadingText>{f.q}</HeadingText></span>
              <span
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border transition ${
                  isOpen ? "rotate-45 border-brand bg-brand text-white" : "border-white/15 text-ash"
                }`}
              >
                <Icon name="plus" className="h-4 w-4" />
              </span>
            </button>
            {isOpen && <p className="px-6 pb-7 text-sm leading-7 text-ash sm:px-7 sm:text-base">{f.a}</p>}
          </div>
        );
      })}
    </div>
  );
};

export const PageHero = ({
  eyebrow,
  title,
  sub,
  chips = [],
  actions,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  chips?: string[];
  actions?: ReactNode;
}) => (
  <section className="relative overflow-hidden border-b border-white/10 pt-32 pb-16 sm:pt-40 sm:pb-24">
    <div className="grain absolute inset-0 opacity-60" />
    <div className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-brand/20 blur-[120px]" />
    <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2">
        <span className="live-dot h-2 w-2 rounded-full bg-mint" />
        <span className="eyebrow text-bone">{eyebrow}</span>
      </span>{" "}
      <h1 className="hero-title mt-6 max-w-5xl text-[clamp(2.4rem,7vw,6.2rem)]"><HeadingText>{title}</HeadingText></h1>{" "}
      {sub && <p className="mt-7 max-w-3xl text-base leading-8 text-ash sm:text-lg">{sub}</p>}{" "}
      {chips.length > 0 && (
        <div className="mt-7 flex flex-wrap gap-2">
          {chips.map((c) => (
            <span key={c} className="rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-ash">
              {c}{" "}
            </span>
          ))}
        </div>
      )}
      {actions && <div className="mt-9 flex flex-wrap gap-3">{actions}</div>}
    </div>
  </section>
);

export const CtaBand = ({
  title = "Ready to build a real online presence?",
  sub = "Tell us about your business and current challenge. You will get a clear recommendation, a written scope and honest pricing — no pressure.",
}: {
  title?: string;
  sub?: string;
}) => {
  const { openQuote } = useQuote();
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
      <div className="card-brand relative overflow-hidden p-8 sm:p-14 lg:p-20">
        <div className="grain absolute inset-0 opacity-40" />
        <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow text-white/80">Let’s talk</p>{" "}
            <h2 className="hero-title mt-5 text-[clamp(2.2rem,6vw,5rem)] text-white"><HeadingText>{title}</HeadingText></h2>{" "}
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/85">{sub}</p>{" "}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <button onClick={() => openQuote()} className="btn-pill h-14 bg-ink px-7 text-sm text-bone hover:bg-black">
              Get Free Consultation <Icon name="arrow-up-right" className="h-4 w-4" />
            </button>
            <a
              href={wa("Hi Grow Karoo, I want to discuss my business growth.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill h-14 border border-white/35 px-7 text-sm text-white hover:bg-white/10"
            >
              <Icon name="message-circle" className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ----------------------------- Cards ----------------------------- */

// Keep the original imagery whenever available, with a local copy of a
// matching subject if an external image host is unavailable or blocks embeds.
export function ContentImage({ slug, src, alt, ...props }: ComponentPropsWithoutRef<"img"> & { slug: string }) {
  const [failed, setFailed] = useState<string>();
  const useFallback = !src || failed === src;
  return (
    <img
      {...props}
      src={useFallback ? `/fallbacks/${slug}.webp` : src}
      alt={alt}
      onError={useFallback ? undefined : () => setFailed(src)}
    />
  );
}

export const ServiceCard = ({ service: s }: { service: Service; index?: number }) => (
  <Link
    to={`/services/${s.slug}`}
    className="group flex h-full flex-col rounded-[1.75rem] border border-white/10 bg-coal p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_24px_60px_rgba(35,127,245,0.18)]"
  >
    {/* Browser-style dots, like the reference course cards */}
    <div className="mb-4 flex items-center justify-between px-1">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-dust">
        {s.num} · {s.category}
      </span>
    </div>

    {s.image ? (
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand/30 via-coal to-graphite">
        <span className="absolute inset-0 grid place-items-center text-brand-300/40">
          <Icon name={s.icon} className="h-12 w-12" />
        </span>
        <ContentImage
          slug={s.slug}
          src={s.image}
          alt={s.name}
          loading="lazy"
          className="relative h-44 w-full object-cover grayscale-[35%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
        />
      </div>
    ) : (
      <div className="grid h-44 place-items-center rounded-2xl bg-gradient-to-br from-brand/40 to-coal text-brand-300">
        <Icon name={s.icon} className="h-10 w-10" />
      </div>
    )}

    <div className="mt-4 flex flex-wrap gap-1.5">
      {s.highlights.slice(0, 3).map((h) => (
        <span key={h} className="rounded-full border border-white/12 px-2.5 py-1 text-[10px] font-semibold text-ash">
          {h}
        </span>
      ))}
    </div>

    <h3 className="display mt-4 text-[1.45rem] font-black leading-[1.08] tracking-[-0.03em] text-bone"><HeadingText>{s.name}</HeadingText></h3>
    <p className="mt-2 line-clamp-2 text-sm leading-6 text-ash">{s.tagline}</p>

    <div className="mt-auto pt-6">
      <div className="flex items-end justify-between gap-3">
        <p className="text-sm text-ash">
          Price{" "}
          <strong className="display text-xl font-black text-bone">
            {inr(s.startingAt)}
            <span className="ml-1 text-xs font-semibold text-dust">{s.priceUnit}</span>
          </strong>
        </p>
        <span className="shrink-0 rounded-md bg-bone px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-wide text-ink">
          {s.priceUnit === "/month" ? "Monthly" : "One-time"}
        </span>
      </div>
      <span className="btn-pill mt-5 h-11 w-fit border border-white/20 px-5 text-sm text-bone transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
        Check Service <Icon name="arrow-right" className="h-4 w-4 transition group-hover:translate-x-0.5" />
      </span>
    </div>
  </Link>
);

export const WorkCard = ({ work: w }: { work: Work }) => (
  <Link to={`/work/${w.slug}`} className="group card-xl flex flex-col overflow-hidden transition duration-500 hover:-translate-y-1.5 hover:border-white/25">
    <div className="relative h-64 overflow-hidden sm:h-80">
      <ContentImage
        slug={w.slug}
        src={w.image}
        alt={w.client}
        loading="lazy"
        className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      <span className="absolute left-6 top-6 rounded-full bg-bone px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
        {w.industry}
      </span>
      <div className="absolute inset-x-6 bottom-6">
        <h3 className="display text-3xl font-black leading-none tracking-[-0.035em] text-bone sm:text-4xl"><HeadingText>{w.client}</HeadingText></h3>
      </div>
    </div>

    <div className="flex flex-1 flex-col p-7 sm:p-9">
      <p className="text-sm leading-7 text-ash">{w.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {w.services.map((s) => (
          <span key={s} className="rounded-full border border-white/12 px-3 py-1.5 text-[11px] font-semibold text-ash">
            {s}
          </span>
        ))}
      </div>
      <div className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(min(100%,9rem),1fr))] gap-3">
        {w.results.slice(0, 2).map((r) => (
          <div key={r.l} className="rounded-2xl bg-white/[0.04] p-4">
            <p className="display text-xl font-black tracking-[-0.03em] text-bone">{r.v}</p>
            <p className="mt-1 text-[11px] font-semibold leading-4 text-dust">{r.l}</p>
          </div>
        ))}
      </div>
      <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-brand-300">
        Read full case study <Icon name="arrow-up-right" className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </div>
  </Link>
);

export const ReviewCard = ({ review: r }: { review: Review }) => {
  const initials = r.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <article className="card-xl flex h-full flex-col p-7 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand font-mono text-xs font-bold text-white">{initials}</span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-bone">{r.name}</p>
          <p className="truncate text-xs text-dust">{r.role}</p>
        </div>
      </div>
      <div className="mt-5 flex items-center gap-2">
        <Stars rating={r.rating} />
        <span className="font-mono text-xs text-bone">{r.rating}</span>
      </div>
      <p className="mt-4 flex-1 text-sm leading-7 text-ash">“{r.text}”</p>
      <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4">
        <span className="rounded-full border border-white/12 px-3 py-1 text-[11px] font-semibold text-ash">{r.service}</span>
        <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-semibold text-mint">
          <Icon name="badge-check" className="h-3.5 w-3.5" /> Verified client
        </span>
      </div>
    </article>
  );
};

export const PackageCard = ({ pkg: p, serviceSlug }: { pkg: ServicePackage; serviceSlug?: string }) => {
  const { openQuote } = useQuote();
  return (
    <div className={`relative flex flex-col rounded-[2rem] p-7 sm:p-8 ${p.popular ? "card-brand" : "card-xl"}`}>
      {p.popular && (
        <span className="absolute -top-3 left-7 rounded-full bg-bone px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink">
          Most popular
        </span>
      )}
      <h3 className="display text-xl font-black tracking-[-0.03em]">{p.name}</h3>
      <div className="mt-4 flex flex-wrap items-baseline gap-x-1.5">
        <span className="display text-4xl font-black tracking-[-0.04em]">{inr(p.price)}</span>
        <span className={`text-xs font-semibold ${p.popular ? "text-white/80" : "text-dust"}`}>{p.unit === "one-time" ? "one-time" : "/month"}</span>
      </div>
      <p className={`mt-3 text-xs leading-6 ${p.popular ? "text-white/85" : "text-ash"}`}>{p.desc}</p>
      <ul className="mt-6 flex-1 space-y-2.5">
        {p.features.map((f) => (
          <li key={f} className={`flex items-start gap-2.5 text-xs font-semibold leading-5 ${p.popular ? "text-white" : "text-ash"}`}>
            <Icon name="check" className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${p.popular ? "text-white" : "text-mint"}`} />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <button
        onClick={() => openQuote({ service: serviceSlug, plan: `${p.name} (${inr(p.price)} ${p.unit === "one-time" ? "one-time" : "per month"})` })}
        className={`btn-pill mt-7 h-12 w-full text-sm ${
          p.popular ? "bg-ink text-bone hover:bg-black" : "border border-white/15 bg-white/[0.04] text-bone hover:bg-white/10"
        }`}
      >
        Select this plan
      </button>
    </div>
  );
};

export const StatStrip = ({ items }: { items: { v: string; l: string }[] }) => (
  <ul className="stat-strip grid grid-cols-3 md:grid-cols-6" aria-label="Grow Karoo at a glance">
    {items.map((s) => (
      <li key={s.l}>
        <strong className="copy-title">{s.v}</strong>
        <span className="stat-label text-bone/75">{s.l}</span>
      </li>
    ))}
  </ul>
);