import type { ReactNode } from "react";
import { Icon } from "./Icon";

/**
 * Technology icons for the Tools & Technology page — drawn as inline SVG /
 * brand-style tiles with a coloured glow (matching the Grow Karoo blue/
 * mint theme). Every tool in src/data/tools.ts gets a recognisable glyph;
 * unknown names fall back to an initials tile.
 */

const Tile = ({
  bg,
  fg = "#fff",
  glow = "rgba(35,127,245,0.55)",
  className = "",
  children,
}: {
  bg: string;
  fg?: string;
  glow?: string;
  className?: string;
  children: ReactNode;
}) => (
  <span
    className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-sm font-black ${className}`}
    style={{ background: bg, color: fg, filter: `drop-shadow(0 0 16px ${glow})` }}
  >
    {children}
  </span>
);

const SvgWrap = ({ glow = "rgba(35,127,245,0.55)", viewBox = "0 0 48 48", children }: { glow?: string; viewBox?: string; children: ReactNode }) => (
  <svg viewBox={viewBox} className="h-14 w-14 shrink-0" style={{ filter: `drop-shadow(0 0 16px ${glow})` }} fill="none" aria-hidden="true">
    {children}
  </svg>
);

const Atom = () => (
  <SvgWrap glow="rgba(97,218,251,0.6)">
    <circle cx="24" cy="24" r="3.2" fill="#61dafb" />
    {[0, 60, 120].map((a) => (
      <ellipse key={a} cx="24" cy="24" rx="16" ry="6.5" stroke="#61dafb" strokeWidth="2.4" transform={`rotate(${a} 24 24)`} />
    ))}
  </SvgWrap>
);

const Waves = ({ color = "#38bdf8", glow = "rgba(56,189,248,0.55)" }: { color?: string; glow?: string }) => (
  <SvgWrap glow={glow}>
    <path d="M5 20c6-7 12-7 18 0s12 7 18 0" stroke={color} strokeWidth="4" strokeLinecap="round" />
    <path d="M5 32c6-7 12-7 18 0s12 7 18 0" stroke={color} strokeWidth="4" strokeLinecap="round" opacity="0.65" />
  </SvgWrap>
);

const Gauge = ({ color = "#fbbc04", glow = "rgba(251,188,4,0.5)" }: { color?: string; glow?: string }) => (
  <SvgWrap glow={glow}>
    <path d="M8 34a16 16 0 0 1 32 0" stroke={color} strokeWidth="4" strokeLinecap="round" />
    <line x1="24" y1="34" x2="33" y2="22" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
    <line x1="7" y1="38" x2="41" y2="38" stroke={color} strokeWidth="3" strokeLinecap="round" opacity="0.6" />
  </SvgWrap>
);

const IconTile = ({ bg, icon, glow }: { bg: string; icon: string; glow: string }) => (
  <Tile bg={bg} glow={glow}>
    <Icon name={icon} className="h-6 w-6" />
  </Tile>
);

export const TechGlyph = ({ name }: { name: string }) => {
  const n = name.toLowerCase();

  if (n.includes("react")) return <Atom />;
  if (n.includes("next.js"))
    return (
      <Tile bg="#0a0a0a" glow="rgba(255,255,255,0.35)" className="border border-white/30">
        <span className="text-[11px] tracking-tight">NEXT<span className="align-super text-[7px] font-bold">.js</span></span>
      </Tile>
    );
  if (n.includes("typescript")) return <Tile bg="#3178c6" glow="rgba(49,120,198,0.6)" className="text-xl">TS</Tile>;
  if (n.includes("javascript")) return <Tile bg="#f7df1e" fg="#111111" glow="rgba(247,223,30,0.5)" className="text-xl">JS</Tile>;
  if (n.includes("tailwind")) return <Waves />;
  if (n.includes("html")) return <Tile bg="#e34f26" glow="rgba(227,79,38,0.55)" className="text-lg">{`</>`}</Tile>;
  if (n.includes("figma"))
    return (
      <SvgWrap glow="rgba(162,89,255,0.55)">
        <circle cx="18" cy="15" r="7" fill="#f24e1e" />
        <circle cx="31" cy="15" r="7" fill="#ff7262" />
        <circle cx="18" cy="28" r="7" fill="#a259ff" />
        <circle cx="31" cy="28" r="7" fill="#1abcfe" />
        <circle cx="18" cy="41" r="0" fill="#0acf83" />
        <path d="M18 35a7 7 0 0 1 7 7c0 2-1.5 3-3 3s-3-1-3-3a3 3 0 0 0-3-3c-1.2 0-2-1-2-2s1-2 4-2z" fill="#0acf83" />
      </SvgWrap>
    );
  if (n.includes("canva"))
    return (
      <Tile bg="linear-gradient(135deg,#00c4cc,#7d2ae8)" glow="rgba(0,196,204,0.5)" className="font-serif text-3xl italic">
        C
      </Tile>
    );
  if (n.includes("photoshop")) return <Tile bg="#001e36" fg="#31a8ff" glow="rgba(49,168,255,0.5)">Ps</Tile>;
  if (n.includes("illustrator")) return <Tile bg="#330000" fg="#ff9a00" glow="rgba(255,154,0,0.5)">Ai</Tile>;
  if (n.includes("wordpress"))
    return (
      <span
        className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#21759b] font-serif text-3xl text-white ring-2 ring-white/70"
        style={{ filter: "drop-shadow(0 0 16px rgba(33,117,155,0.6))" }}
      >
        W
      </span>
    );
  if (n.includes("php"))
    return (
      <span
        className="grid h-14 w-16 shrink-0 place-items-center rounded-full bg-[#777bb4] text-base font-black italic text-white"
        style={{ filter: "drop-shadow(0 0 16px rgba(119,123,180,0.6))" }}
      >
        php
      </span>
    );
  if (n.includes("mysql")) return <Tile bg="#00758f" glow="rgba(0,117,143,0.55)" className="text-[10px] tracking-tight">MySQL</Tile>;
  if (n.includes("node")) return <Tile bg="#1c2b1c" fg="#8cc84b" glow="rgba(140,200,75,0.5)" className="border border-[#539e43]/60 text-xs">Node</Tile>;
  if (n.includes("shopify")) return <Tile bg="#95bf47" glow="rgba(149,191,71,0.5)" className="font-serif text-3xl">S</Tile>;
  if (n.includes("woocommerce")) return <Tile bg="#7f54b3" glow="rgba(127,84,179,0.55)" className="text-[11px]">Woo</Tile>;
  if (n.includes("rest")) return <IconTile bg="rgba(255,255,255,0.06)" icon="repeat" glow="rgba(41,199,166,0.55)" />;
  if (n.includes("flutter"))
    return (
      <SvgWrap glow="rgba(19,185,253,0.55)">
        <path d="M15 5h15L17 27h-9z" fill="#13b9fd" />
        <path d="M30 5L10 25h11l16-14z" fill="#02569b" transform="translate(2 6)" />
      </SvgWrap>
    );
  if (n.includes("firebase"))
    return (
      <SvgWrap glow="rgba(255,148,0,0.55)">
        <path d="M25 4c1.5 8-7 10.5-7 18a7 7 0 0 0 14 0c0-3.2-2-4.6-2-7.4 4.2 3 6.5 7.3 6.5 11.4A11.5 11.5 0 0 1 13 26C13 14.5 22 12 25 4z" fill="#ff9100" />
      </SvgWrap>
    );
  if (n.includes("razorpay")) return <Tile bg="#0f52ba" glow="rgba(15,82,186,0.6)" className="text-xs">Rz</Tile>;
  if (n.includes("payu")) return <Tile bg="#86c832" fg="#15330a" glow="rgba(134,200,50,0.5)" className="text-[10px]">PayU</Tile>;
  if (n.includes("play console")) return <IconTile bg="rgba(255,255,255,0.06)" icon="smartphone" glow="rgba(135,197,255,0.5)" />;
  if (n.includes("cloudflare"))
    return (
      <SvgWrap glow="rgba(245,130,31,0.55)">
        <circle cx="17" cy="29" r="8" fill="#f6821f" />
        <circle cx="26" cy="22" r="10" fill="#f6821f" />
        <circle cx="35" cy="29" r="7" fill="#f6821f" />
        <rect x="9" y="27" width="31" height="9" rx="4.5" fill="#f6821f" />
      </SvgWrap>
    );
  if (n.includes("vercel") || n.includes("netlify"))
    return (
      <SvgWrap glow="rgba(255,255,255,0.4)">
        <path d="M24 8L43 41H5z" fill="#ffffff" />
      </SvgWrap>
    );
  if (n.includes("hostinger")) return <Tile bg="#673de6" glow="rgba(103,61,230,0.55)" className="text-xl">H</Tile>;
  if (n.includes("github")) return <Tile bg="#111111" glow="rgba(255,255,255,0.35)" className="border border-white/25 text-lg">GH</Tile>;
  if (n.includes("encrypt") || n.includes("wordfence") || n.includes("updraft")) return <IconTile bg="#0b3d5c" icon="shield-check" glow="rgba(41,199,166,0.55)" />;
  if (n.includes("pagespeed")) return <Gauge />;
  if (n.includes("lighthouse")) return <Gauge color="#29c7a6" glow="rgba(41,199,166,0.55)" />;
  if (n.includes("search console")) return <IconTile bg="#1a73e8" icon="search" glow="rgba(26,115,232,0.6)" />;
  if (n.includes("analytics"))
    return (
      <SvgWrap glow="rgba(249,171,0,0.55)">
        <rect x="10" y="26" width="7" height="14" rx="1.5" fill="#f9ab00" />
        <rect x="20.5" y="18" width="7" height="22" rx="1.5" fill="#e37400" />
        <rect x="31" y="9" width="7" height="31" rx="1.5" fill="#fbbc04" />
      </SvgWrap>
    );
  if (n.includes("ahrefs")) return <Tile bg="#f07818" glow="rgba(240,120,24,0.55)">Ah</Tile>;
  if (n.includes("screaming")) return <Tile bg="#2e7d32" glow="rgba(46,125,50,0.55)" className="text-xs">SF</Tile>;
  if (n.includes("keyword planner")) return <Tile bg="#1a73e8" glow="rgba(26,115,232,0.6)" className="text-[10px]">GP</Tile>;
  if (n.includes("looker")) return <Tile bg="#669df6" glow="rgba(102,157,246,0.55)" className="text-xs">LS</Tile>;
  if (n.includes("meta") || n.includes("events manager"))
    return (
      <span className="grid h-14 w-14 shrink-0 place-items-center text-[2.4rem] font-bold leading-none text-[#0082fb]" style={{ filter: "drop-shadow(0 0 16px rgba(0,130,251,0.6))" }} aria-hidden="true">
        ∞
      </span>
    );
  if (n.includes("instagram"))
    return (
      <Tile bg="linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)" glow="rgba(238,42,123,0.5)">
        <Icon name="instagram" className="h-6 w-6" />
      </Tile>
    );
  if (n.includes("facebook")) return <Tile bg="#1877f2" glow="rgba(24,119,242,0.6)" className="font-serif text-2xl">f</Tile>;
  if (n.includes("linkedin")) return <Tile bg="#0a66c2" glow="rgba(10,102,194,0.6)">in</Tile>;
  if (n.includes("buffer")) return <Tile bg="#231f20" glow="rgba(255,255,255,0.3)" className="border border-white/20">B</Tile>;
  if (n.includes("capcut")) return <Tile bg="#000000" glow="rgba(255,255,255,0.3)" className="border border-white/25">Cc</Tile>;
  if (n.includes("premiere")) return <Tile bg="#00002b" fg="#9999ff" glow="rgba(153,153,255,0.5)">Pr</Tile>;
  if (n.includes("davinci")) return <Tile bg="#232323" glow="rgba(255,255,255,0.3)" className="border border-white/20">Da</Tile>;
  if (n.includes("lead ads")) return <IconTile bg="#1877f2" icon="users" glow="rgba(24,119,242,0.6)" />;
  if (n.includes("wati")) return <Tile bg="#00a884" glow="rgba(0,168,132,0.55)" className="text-xs">WA</Tile>;
  if (n.includes("whatsapp")) return <IconTile bg="#25d366" icon="message-circle" glow="rgba(37,211,102,0.55)" />;
  if (n.includes("hubspot")) return <Tile bg="#ff7a59" glow="rgba(255,122,89,0.55)" className="text-xs">HS</Tile>;
  if (n.includes("zoho")) return <Tile bg="#226db4" glow="rgba(34,109,180,0.55)" className="text-xs">Zo</Tile>;
  if (n.includes("qr"))
    return (
      <SvgWrap glow="rgba(255,255,255,0.4)">
        <rect x="8" y="8" width="13" height="13" rx="2" stroke="#fff" strokeWidth="3" />
        <rect x="27" y="8" width="13" height="13" rx="2" stroke="#fff" strokeWidth="3" />
        <rect x="8" y="27" width="13" height="13" rx="2" stroke="#fff" strokeWidth="3" />
        <rect x="27" y="27" width="6" height="6" fill="#fff" />
        <rect x="36" y="36" width="6" height="6" fill="#fff" />
      </SvgWrap>
    );
  if (n.includes("google ads")) return <IconTile bg="#4285f4" icon="trending-up" glow="rgba(66,133,244,0.6)" />;
  if (n.includes("tag manager")) return <Tile bg="#4285f4" glow="rgba(66,133,244,0.6)" className="text-[10px]">GTM</Tile>;
  if (n.includes("sheets")) return <IconTile bg="#34a853" icon="clipboard-list" glow="rgba(52,168,83,0.55)" />;
  if (n.includes("zapier")) return <Tile bg="#ff4a00" glow="rgba(255,74,0,0.55)" className="text-2xl italic">Z</Tile>;
  if (n.includes("callrail")) return <Tile bg="#0a2540" glow="rgba(35,127,245,0.55)" className="text-xs">CR</Tile>;
  if (n.includes("notion")) return <Tile bg="#111111" glow="rgba(255,255,255,0.3)" className="border border-white/25 font-serif text-xl">N</Tile>;
  if (n.includes("trello")) return <Tile bg="#0079bf" glow="rgba(0,121,191,0.55)" className="text-xl">T</Tile>;
  if (n.includes("browserstack")) return <Tile bg="#232323" fg="#7dfcd0" glow="rgba(125,252,208,0.45)" className="border border-white/20 text-[10px]">BS</Tile>;
  if (n.includes("rich results")) return <IconTile bg="#1a73e8" icon="badge-check" glow="rgba(26,115,232,0.6)" />;
  if (n.includes("wave")) return <Waves color="#7dd3fc" glow="rgba(125,211,252,0.5)" />;
  if (n.includes("broken link")) return <IconTile bg="#b3261e" icon="x" glow="rgba(179,38,30,0.55)" />;

  const initials =
    name
      .replace(/[^A-Za-z0-9 ]/g, " ")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase() || "•";
  return (
    <Tile bg="linear-gradient(140deg,#2f8bff,#0961d8)" glow="rgba(35,127,245,0.55)">
      {initials}
    </Tile>
  );
};
