import { SERVICES } from "../data/services";
import { COMBOS, ADDONS } from "../data/company";
import { FAQS } from "../data/faq";
import { BRAND, LOCATION, PROCESS } from "../data/site";
import { EMAIL, PHONE_DISPLAY, inr } from "./format";
import type { Service } from "../data/types";

/**
 * GrowAI knowledge engine (default, no-backend mode).
 *
 * Every answer is assembled ONLY from data that already exists on this
 * website (src/data/services*, company.ts, faq.ts, site.ts). If a question
 * cannot be answered from that data, the engine says so instead of
 * inventing a price or a claim. The optional live-AI mode (api/growai.js)
 * receives this same site data as its only allowed source of truth.
 */

export type GrowAnswer = { text: string; slug?: string; linkLabel?: string };

const SERVICE_KEYWORDS: Record<string, string[]> = {
  "website-development": ["website", "web site", "web development", "ecommerce", "e-commerce", "e commerce", "shopify", "woo", "web app", "site ban", "site banao", "website banwa"],
  "app-development": ["app", "android", "ios", "mobile app", "application ban", "app banwa"],
  seo: ["seo", "google rank", "ranking", "search engine", "google pe", "google par", "google business", "gbp", "maps pack", "local seo"],
  "meta-ads": ["meta ads", "facebook ad", "fb ad", "instagram ad", "insta ad", "facebook ads", "instagram ads"],
  "lead-generation": ["lead", "leads", "funnel", "enquiry system", "enquiries chahiye"],
  "digital-marketing": ["digital marketing", "full stack", "growth stack", "sab kuch", "complete marketing", "marketing package"],
  "social-media": ["social media", "instagram post", "facebook post", "posts", "content calendar", "social"],
  "whatsapp-marketing": ["whatsapp marketing", "whatsapp broadcast", "broadcast", "whatsapp automation", "whatsapp campaign", "whatsapp setup"],
  "video-photo-production": ["video", "photo shoot", "shoot", "reel edit", "video edit", "photography", "camera", "reels ban"],
  "graphic-design": ["graphic", "logo", "design", "brochure", "brand kit", "banner", "pamphlet"],
};

const has = (t: string, ...words: string[]) => words.some((w) => t.includes(w));

const pkgLine = (s: Service) =>
  s.packages.map((p) => `• ${p.name} — ${inr(p.price)}${p.unit === "/month" ? "/month" : " one-time"}`).join("\n");

const unitSuffix = (u: string) => (u.startsWith("/") ? u : ` ${u}`);

const servicePriceText = (s: Service) =>
  `${s.name} — website par listed pricing:\n${pkgLine(s)}\n\nTimeline (website ke hisaab se): ${s.timeline}.\nStarting point: ${inr(s.startingAt)}${unitSuffix(s.priceUnit)}.\n\n${s.tagline}.\nExact quotation requirement sunne ke baad written scope ke saath diya jata hai — koi hidden price main invent nahi kar sakta. Phir bhi final number WhatsApp par confirm kar sakte ho.`;

const serviceOverviewText = (s: Service) =>
  `${s.name}\n${s.summary}\n\nListed packages:\n${pkgLine(s)}\n\nTimeline: ${s.timeline}. Highlights: ${s.highlights.join(" · ")}.`;

const allServicesText = () =>
  `Grow Karoo ki saari ${SERVICES.length} services, website ke listed starting prices ke saath:\n${SERVICES.map(
    (s) => `• ${s.shortName} — from ${inr(s.startingAt)}${unitSuffix(s.priceUnit)} (${s.timeline})`
  ).join("\n")}\n\nKisi ek service ka packages + timeline jaanna hai to uska naam type karo, jaise "Website ki price" ya "SEO kitne me hoga".`;

const combosText = () =>
  `Website par listed growth stacks (Digital Marketing packages):\n${COMBOS.map(
    (c) => `• ${c.name} — ${inr(c.price)}/month (${c.save})\n  ${c.desc}`
  ).join("\n")}\n\nNote: ad spend in stacks me included nahi hota — website ke hisaab se media spend aapke apne ad account se directly platform ko jata hai, koi mark-up nahi.`;

const addonsText = () =>
  `Website par listed kuch add-ons aur unki prices:\n${ADDONS.map(([t, p]) => `• ${t} — ${p}`).join("\n")}`;

export const matchService = (raw: string): Service | undefined => {
  const t = " " + raw.toLowerCase() + " ";
  let best: Service | undefined;
  let bestScore = 0;
  for (const s of SERVICES) {
    let score = 0;
    const kws = SERVICE_KEYWORDS[s.slug] || [];
    for (const k of kws) if (t.includes(k)) score += k.length > 5 ? 3 : 2;
    if (t.includes(s.shortName.toLowerCase())) score += 4;
    if (t.includes(s.name.toLowerCase())) score += 4;
    // plain "ads" without a platform -> Meta Ads is the listed ads service
    if (s.slug === "meta-ads" && /\bads\b|\bads chahiye\b|\bvigyapan\b/.test(t)) score += 1;
    if (score > bestScore) {
      bestScore = score;
      best = s;
    }
  }
  return bestScore > 0 ? best : undefined;
};

export const answerGrowAI = (rawInput: string): GrowAnswer => {
  const raw = rawInput.trim();
  const t = " " + raw.toLowerCase() + " ";
  const service = matchService(raw);
  const wantsPrice = has(t, "price", "cost", "kitna", "charges", "fee", "rate", "budget", "package", "plan", "me hoga", "me milega", "starting");
  const wantsTime = has(t, "timeline", "kab tak", "how long", "kitna time", "duration", "weeks", "days", "din me", "hafte", "mahine", "months");

  // Greeting
  if (/^\s*(hi|hello|hey|namaste|namaskar|hola)\b/.test(t) && raw.length < 30) {
    return {
      text: `Namaste! Grow Karoo me aapka swagat hai. Main GrowAI hoon — saari services, unke website-listed prices aur timelines bata sakta hoon.\n\nPehle koi service pick karo ya apna sawal English / Hinglish me type karo.`,
    };
  }

  // Careers — only the Business Development Executive role is open
  if (has(t, "career", "hiring", "job", "naukri", "vacancy", "commission", "business development", "bde", "apply", "kaam chahiye")) {
    return {
      text: `Filhaal sirf ek role open hai: Business Development Executive (Freelance Growth Partner).\n\n• Har completed project par 15% commission\n• Location: Lucknow, Kanpur, Raebareli, Lalganj, UP, India\n• Baaki saare department roles abhi closed hain\n\nCareers page par role details, real package prices par 15% ke examples, ek commission calculator aur apply form hai. Form submit karne par saari details ke saath WhatsApp message khulta hai.`,
      slug: "/careers",
      linkLabel: "Careers page dekho — 15% commission role",
    };
  }

  // Contact
  if (has(t, "phone number", "contact number", "call kar", "call karo", "email", "sampark", "baat karna", "baat karni", "contact karo", "number do")) {
    return {
      text: `Grow Karoo se baat karne ke options website par ye hain:\n\n• WhatsApp / Call: ${PHONE_DISPLAY}\n• Email: ${EMAIL}\n• Working hours: ${BRAND.hours}\n• Typical reply: ${BRAND.responseTime}\n\nWhatsApp par message bhejoge to seedha hamari team tak jayega.`,
    };
  }

  // Growth stacks / combos
  if (has(t, "combo", "stack", "bundle", "visibility stack", "lead engine", "full growth")) {
    return { text: combosText() };
  }

  // Add-ons
  if (has(t, "addon", "add-on", "extra page", "extra reel", "add on")) {
    return { text: addonsText() };
  }

  // A specific service
  if (service) {
    // Service FAQ match (only from that service's own listed FAQs)
    const words = t.split(/[^a-z0-9]+/).filter((w) => w.length > 3);
    let bestFaq: { q: string; a: string } | undefined;
    let bestScore = 0;
    for (const f of service.faqs) {
      const hay = (f.q + " " + f.a).toLowerCase();
      const score = words.filter((w) => hay.includes(w)).length;
      if (score > bestScore) {
        bestScore = score;
        bestFaq = f;
      }
    }
    if (!wantsPrice && !wantsTime && bestFaq && bestScore >= 3) {
      return {
        text: `${service.shortName} — aksar poochha jaane wala sawal:\n\nQ: ${bestFaq.q}\nA: ${bestFaq.a}`,
        slug: service.slug,
        linkLabel: `View ${service.shortName} — full details & packages`,
      };
    }
    if (wantsTime && !wantsPrice) {
      return {
        text: `${service.shortName} ka timeline website ke hisaab se: ${service.timeline}.\n\nListed packages:\n${pkgLine(service)}\n\nTimeline ka exact plan discovery call ke baad written scope me diya jata hai.`,
        slug: service.slug,
        linkLabel: `View ${service.shortName} — process & packages`,
      };
    }
    return {
      text: wantsPrice ? servicePriceText(service) : serviceOverviewText(service),
      slug: service.slug,
      linkLabel: `View ${service.shortName} — packages, process & FAQs`,
    };
  }

  // Generic "ads" / "marketing" without a clear service
  if (has(t, "ads", "advertising", "vigyapan") && has(t, "google")) {
    return {
      text: `Website ke hisaab se Google Ads management ek add-on ke roop me listed hai: ${inr(7999)}/month (company add-ons list).\n\nMeta Ads (Facebook & Instagram) ek full service hai — Starter ${inr(7999)}/month se, Growth ${inr(14999)}/month, Scale ${inr(24999)}/month. Ad spend hamesha aapke apne account se jata hai, usmein koi mark-up nahi.\n\nKaunsi channel aapke liye sahi rahegi, ye WhatsApp par apna business batakar confirm kar sakte ho.`,
      slug: "meta-ads",
      linkLabel: "View Meta Ads — packages & FAQs",
    };
  }

  // All services / generic price
  if (has(t, "all services", "saari services", "sab services", "services list", "kya kya services", "all service") || (wantsPrice && !service)) {
    return { text: allServicesText() + "\n\n" + combosText() };
  }

  // Location
  if (has(t, "location", "kahan based", "kahan ho", "which city", "which cities", "city me", "cities")) {
    return {
      text: `Grow Karoo ${LOCATION.base} based hai aur India bhar ke businesses ke saath remote kaam karta hai.\n\nServed areas (website ke hisaab se): ${LOCATION.areas.join(" · ")}.\n\n${LOCATION.note}`,
    };
  }

  // Process / how to start
  if (has(t, "kaise start", "how to start", "process", "shuru kaise", "start kaise", "kaam kaise", "how does it work")) {
    return {
      text: `Website par listed hamara kaam karne ka tareeka:\n${PROCESS.map((p) => `${p.n}. ${p.t} — ${p.d} (${p.o})`).join("\n")}\n\nStart karne ke liye WhatsApp par ek message kaafi hai — pehle discovery call hoti hai, phir written scope, timeline aur quotation milta hai. Koi kaam bina aapki approval ke shuru nahi hota.`,
    };
  }

  // Work / reviews
  if (has(t, "portfolio", "work dekho", "hamara work", "our work", "projects", "reviews", "review")) {
    return {
      text: `Hamare projects aur client reviews website ke Work aur Reviews pages par listed hain — wahin real case studies milengi. Main yahan koi number ya claim invent nahi karunga jo website par na ho.`,
      slug: "/work",
      linkLabel: "Work page dekho",
    };
  }

  // Best matching website FAQ (word overlap)
  const words = t.split(/[^a-z0-9]+/).filter((w) => w.length > 3);
  let bestFaq: { q: string; a: string } | undefined;
  let bestScore = 0;
  for (const f of FAQS) {
    const hay = (f.q + " " + f.a).toLowerCase();
    const score = words.filter((w) => hay.includes(w)).length;
    if (score > bestScore) {
      bestScore = score;
      bestFaq = f;
    }
  }
  if (bestFaq && bestScore >= 2) {
    return { text: `Website ke FAQs ke hisaab se:\n\nQ: ${bestFaq.q}\nA: ${bestFaq.a}` };
  }

  // Honest fallback — never invent
  return {
    text: `Is sawal ka jawab website ke official data (services, packages, FAQs) me mujhe saaf nahi mila — aur main aapko koi price ya claim bana kar nahi bataunga.\n\nAap kisi service ka naam likh sakte ho (jaise "website", "SEO", "Meta Ads", "WhatsApp Marketing"), ya seedha ${PHONE_DISPLAY} par WhatsApp karke poochh sakte ho. Team written scope ke saath sahi jawab degi.`,
  };
};

/** Compact, public site-data context sent to the optional server-side AI
 *  endpoint (api/growai.js). It contains no secrets — only what is already
 *  published on the website. The server instructs the model to answer
 *  ONLY from this context. */
export const buildGrowAIContext = (): string => {
  const lines: string[] = [
    `Company: ${BRAND.name} — ${BRAND.tagline}. Based: ${LOCATION.base}. Served: ${LOCATION.areas.join(", ")}.`,
    `Contact: WhatsApp/Call ${PHONE_DISPLAY}, Email ${EMAIL}, Hours: ${BRAND.hours}.`,
    "",
    "SERVICES (name | starting price | timeline | packages):",
    ...SERVICES.map(
      (s) =>
        `${s.name} | from ${inr(s.startingAt)}${s.priceUnit} | ${s.timeline} | ${s.packages.map((p) => `${p.name} ${inr(p.price)}${p.unit}`).join("; ")} | ${s.summary}`
    ),
    "",
    "GROWTH STACKS:",
    ...COMBOS.map((c) => `${c.name} | ${inr(c.price)}/month | ${c.desc} | Includes: ${c.features.join(", ")}`),
    "",
    "ADD-ONS:",
    ...ADDONS.map(([t, p]) => `${t}: ${p}`),
    "",
    "PROCESS:",
    ...PROCESS.map((p) => `${p.n} ${p.t}: ${p.d}`),
    "",
    "CAREERS FACT (from Careers page): Only Business Development Executive (Freelance) hiring is open. 15% commission per completed project. Locations: Lucknow, Kanpur, Raebareli, Lalganj, UP, India. All other department roles are currently closed.",
    "",
    "SELECTED WEBSITE FAQS:",
    ...FAQS.slice(0, 40).map((f) => `Q: ${f.q} A: ${f.a}`),
  ];
  return lines.join("\n").slice(0, 14000);
};
