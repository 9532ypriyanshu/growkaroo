import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { BRAND } from "../data/site";

export const TARGET_LOCATIONS = [
  "Lalganj",
  "Raebareli",
  "Lucknow",
  "Lucknow Ashiyana",
  "Lucknow Gomti Nagar",
  "Kanpur",
  "Unnao",
  "Beeghapur",
  "Fatehpur",
  "Prayagraj",
] as const;

export const LOCATION_LINE =
  "Lalganj, Raebareli, Lucknow (Ashiyana & Gomti Nagar), Kanpur, Unnao, Beeghapur, Fatehpur & Prayagraj";

const DEFAULT_OG_IMAGE = `${BRAND.site}/grow.png`;

type RouteMeta = {
  title: string;
  description: string;
  keywords: string;
  robots?: string;
  type?: "website" | "article";
};

function clampText(text: string, max: number): string {
  if (text.length <= max) return text;
  return text.slice(0, max - 1).replace(/\s+\S*$/, "").trim() + "…";
}

const ROUTE_SEO: Record<string, RouteMeta> = {
  "/": {
    title: "Grow Karoo — Digital Marketing, SEO & Website Agency in UP",
    description:
      "Grow Karoo: digital marketing, SEO, website, WhatsApp & social media agency in Lalganj, Raebareli, Lucknow, Kanpur, Unnao, Beeghapur, Fatehpur & Prayagraj.",
    keywords:
      "digital marketing agency UP, SEO agency Lucknow, website development Raebareli, WhatsApp marketing Kanpur, social media marketing Prayagraj, Lalganj, Unnao, Beeghapur, Fatehpur, Ashiyana, Gomti Nagar",
  },
  "/services": {
    title: "Digital Marketing, SEO & Web Services in UP | Grow Karoo",
    description:
      "SEO, website & app development, Meta ads, social media & WhatsApp marketing in Lalganj, Raebareli, Lucknow, Kanpur, Unnao, Beeghapur, Fatehpur & Prayagraj.",
    keywords:
      "digital marketing services UP, SEO services Raebareli Lucknow, website design Kanpur Prayagraj, WhatsApp marketing Unnao Fatehpur",
  },
  "/work": {
    title: "Case Studies & Portfolio — Grow Karoo Digital Agency UP",
    description:
      "See website, SEO, Meta ads, WhatsApp & social media results delivered by Grow Karoo for businesses across Raebareli, Lucknow, Kanpur & Prayagraj.",
    keywords:
      "Grow Karoo portfolio, digital marketing case studies UP, website design work Lucknow Raebareli Kanpur",
  },
  "/pricing": {
    title: "Website, SEO & Digital Marketing Pricing | Grow Karoo",
    description:
      "Transparent pricing for websites, apps, SEO, Meta ads, social media & WhatsApp marketing in Lalganj, Raebareli, Lucknow, Kanpur, Unnao & Prayagraj.",
    keywords:
      "website cost Raebareli Lucknow, SEO package price Kanpur, digital marketing pricing UP, Prayagraj",
  },
  "/about": {
    title: "About Grow Karoo — Digital Marketing Agency in UP",
    description:
      "Meet Grow Karoo, a digital marketing, SEO, website & app agency serving Lalganj, Raebareli, Lucknow (Ashiyana & Gomti Nagar), Kanpur, Unnao & Prayagraj.",
    keywords:
      "about Grow Karoo, best digital agency Lalganj Raebareli, digital marketing company Uttar Pradesh",
  },
  "/reviews": {
    title: "Client Reviews & Testimonials — Grow Karoo UP",
    description:
      "Honest client reviews for Grow Karoo's SEO, website development, Meta ads, WhatsApp & social media marketing services across Uttar Pradesh.",
    keywords: "Grow Karoo reviews, digital marketing agency testimonials UP",
  },
  "/tech": {
    title: "Tools & Tech Stack — Web, SEO & Ads | Grow Karoo",
    description:
      "Modern React, WordPress, SEO, analytics, Meta Ads & WhatsApp API tools Grow Karoo uses to build fast websites, apps and lead systems.",
    keywords: "web development tech stack UP, SEO tools agency Lucknow Kanpur",
  },
  "/blog": {
    title: "SEO, Website & Digital Marketing Blog — Grow Karoo",
    description:
      "Practical guides on website cost in India, local SEO, Google Maps ranking, WhatsApp marketing rules, Meta ads & mobile speed.",
    keywords: "SEO blog India, local SEO guide UP, website cost guide India",
  },
  "/faq": {
    title: "FAQs — SEO, Websites & Pricing | Grow Karoo",
    description:
      "Clear answers on Grow Karoo's digital marketing services, pricing, timelines, ownership & service areas across UP and India.",
    keywords: "Grow Karoo FAQ, digital marketing agency questions UP",
  },
  "/contact": {
    title: "Contact Grow Karoo — Raebareli, Lucknow, Kanpur & UP",
    description:
      "Book a free digital marketing consultation on WhatsApp (+91 95326 82449). Serving Lalganj, Raebareli, Lucknow, Kanpur, Unnao, Fatehpur & Prayagraj.",
    keywords:
      "contact Grow Karoo, digital marketing consultation Raebareli Lucknow Kanpur Prayagraj",
  },
  "/careers": {
    title: "Careers at Grow Karoo — Digital, Dev & Design Jobs",
    description:
      "Join Grow Karoo's remote-first team of developers, SEO specialists, designers & marketers serving businesses across UP and India.",
    keywords: "digital marketing jobs Raebareli Lucknow Kanpur, Grow Karoo careers",
  },
  "/privacy": {
    title: "Privacy Policy — Grow Karoo",
    description:
      "Read Grow Karoo's privacy policy and how we protect client and website visitor data.",
    keywords: "Grow Karoo privacy policy",
  },
  "/terms": {
    title: "Terms & Conditions — Grow Karoo",
    description:
      "Read Grow Karoo's terms of service for digital marketing, SEO, web and creative projects.",
    keywords: "Grow Karoo terms and conditions",
  },
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export type SeoProps = {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  type?: "website" | "article";
  robots?: string;
  jsonLd?: Record<string, unknown>;
};

export function Seo({
  title,
  description,
  keywords,
  image,
  type,
  robots,
  jsonLd,
}: SeoProps = {}) {
  const { pathname } = useLocation();
  const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const routeMeta = ROUTE_SEO[cleanPath];

  const finalTitle = clampText(title ?? routeMeta?.title ?? ROUTE_SEO["/"].title, 65);
  const finalDesc = clampText(
    description ?? routeMeta?.description ?? ROUTE_SEO["/"].description,
    158,
  );
  const finalKeywords = keywords ?? routeMeta?.keywords ?? ROUTE_SEO["/"].keywords;
  const finalImage = image ?? DEFAULT_OG_IMAGE;
  const finalType = type ?? routeMeta?.type ?? "website";
  const finalRobots = robots ?? routeMeta?.robots ?? "index, follow, max-image-preview:large";
  const canonicalUrl = `${BRAND.site}${cleanPath === "/" ? "/" : cleanPath}`;

  useEffect(() => {
    document.title = finalTitle;
    upsertMeta("name", "description", finalDesc);
    upsertMeta("name", "keywords", finalKeywords);
    upsertMeta("name", "robots", finalRobots);
    upsertLink("canonical", canonicalUrl);

    upsertMeta("property", "og:title", finalTitle);
    upsertMeta("property", "og:description", finalDesc);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:type", finalType);
    upsertMeta("property", "og:image", finalImage);
    upsertMeta("property", "og:site_name", BRAND.name);
    upsertMeta("property", "og:locale", "en_IN");

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", finalTitle);
    upsertMeta("name", "twitter:description", finalDesc);
    upsertMeta("name", "twitter:image", finalImage);
  }, [finalTitle, finalDesc, finalKeywords, finalRobots, canonicalUrl, finalType, finalImage]);

  useEffect(() => {
    const id = "gk-page-jsonld";
    const existing = document.getElementById(id);
    if (!jsonLd) {
      if (existing) existing.remove();
      return;
    }
    const script = existing ?? document.createElement("script");
    script.id = id;
    script.setAttribute("type", "application/ld+json");
    script.textContent = JSON.stringify(jsonLd);
    if (!existing) document.head.appendChild(script);
    return () => {
      const el = document.getElementById(id);
      if (el) el.remove();
    };
  }, [jsonLd]);

  return null;
}
