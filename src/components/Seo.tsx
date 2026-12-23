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
  "Lalganj, Raebareli, Lucknow (Ashiyana & Gomti Nagar), Kanpur, Unnao, Beeghapur, Fatehpur & Prayagraj (UP)";

const DEFAULT_OG_IMAGE = `${BRAND.site}/grow.png`;

type RouteMeta = {
  title: string;
  description: string;
  keywords: string;
  robots?: string;
  type?: "website" | "article";
};

const ROUTE_SEO: Record<string, RouteMeta> = {
  "/": {
    title:
      "Grow Karoo — Best Digital Marketing, SEO, Website & App Agency in Lalganj, Raebareli, Lucknow, Kanpur & Prayagraj",
    description:
      "Grow Karoo is a full-service digital marketing agency offering SEO, Website & App Development, Meta Ads, Social Media, WhatsApp Marketing, Video/Photo Shoot & Graphic Design in Lalganj, Raebareli, Lucknow (Ashiyana & Gomti Nagar), Kanpur, Unnao, Beeghapur, Fatehpur & Prayagraj, UP.",
    keywords:
      "digital marketing agency Lalganj, digital marketing Raebareli, SEO agency Lucknow, website development Kanpur, app development Lucknow Gomti Nagar, Meta ads Ashiyana Lucknow, social media marketing Unnao, digital marketing Beeghapur, SEO agency Fatehpur, website design Prayagraj, Grow Karoo",
  },
  "/services": {
    title:
      "Digital Marketing, SEO, Website & App Services | Raebareli, Lucknow, Kanpur, Unnao, Fatehpur & Prayagraj — Grow Karoo",
    description:
      "Explore 10 digital growth services: SEO, Website Development, App Development, Meta Ads, Lead Generation, Social Media, WhatsApp Marketing, Video/Photo Shoot & Graphic Design across Lalganj, Raebareli, Lucknow (Ashiyana, Gomti Nagar), Kanpur, Unnao, Beeghapur, Fatehpur & Prayagraj.",
    keywords:
      "digital marketing services UP, SEO services Raebareli Lucknow, web development Kanpur Prayagraj, WhatsApp marketing Unnao Fatehpur, video editing Lalganj Beeghapur",
  },
  "/work": {
    title: "Our Work & Case Studies — Grow Karoo Digital Marketing Agency UP",
    description:
      "See real website, SEO, Meta Ads, social media and lead generation projects delivered by Grow Karoo for businesses in Raebareli, Lucknow, Kanpur, Unnao, Fatehpur, Prayagraj & across India.",
    keywords:
      "Grow Karoo portfolio, digital marketing case studies UP, website design work Lucknow Raebareli Kanpur",
  },
  "/pricing": {
    title:
      "Transparent Pricing — Website, SEO, Social Media & Ads Packages | Grow Karoo",
    description:
      "Honest, upfront pricing for websites, app development, SEO, Meta ads, social media marketing, WhatsApp marketing and graphic design in Lalganj, Raebareli, Lucknow, Kanpur, Unnao, Beeghapur, Fatehpur & Prayagraj.",
    keywords:
      "website cost Raebareli Lucknow, SEO package price Kanpur, digital marketing pricing UP, social media package Prayagraj",
  },
  "/about": {
    title:
      "About Grow Karoo — Digital Growth Agency Serving Raebareli, Lucknow, Kanpur & Prayagraj",
    description:
      "Meet Grow Karoo — a remote-first digital marketing, web, app & creative agency proudly serving Lalganj, Raebareli, Lucknow (Ashiyana & Gomti Nagar), Kanpur, Unnao, Beeghapur, Fatehpur, Prayagraj and Pan-India.",
    keywords:
      "about Grow Karoo, best digital agency Lalganj Raebareli, digital marketing company Uttar Pradesh",
  },
  "/reviews": {
    title: "Client Reviews & Testimonials — Grow Karoo",
    description:
      "Read honest reviews from local and Indian businesses growing with Grow Karoo's SEO, website development, Meta ads and social media services across UP.",
    keywords: "Grow Karoo reviews, digital marketing agency testimonials UP",
  },
  "/tech": {
    title: "Tools & Tech Stack — React, Next.js, WordPress, SEO & Ads | Grow Karoo",
    description:
      "The modern engineering, analytics, SEO, Meta Ads, WhatsApp API and creative tools Grow Karoo uses to build fast websites, apps and high-ROI campaigns.",
    keywords: "web development tech stack UP, SEO tools agency Lucknow Kanpur",
  },
  "/blog": {
    title: "Digital Marketing, SEO & Website Blog — Grow Karoo",
    description:
      "Practical guides on website cost in India, local SEO checklists, Google Maps ranking, WhatsApp marketing rules, Meta ads and mobile speed for growing businesses.",
    keywords: "SEO blog India, local SEO guide UP, website cost guide India",
  },
  "/faq": {
    title: "FAQs — Digital Marketing, SEO, Websites & Pricing | Grow Karoo",
    description:
      "Clear answers about Grow Karoo's services, timelines, pricing, ownership, SEO expectations and service areas across Lalganj, Raebareli, Lucknow, Kanpur, Unnao, Beeghapur, Fatehpur & Prayagraj.",
    keywords: "Grow Karoo FAQ, digital marketing agency questions UP",
  },
  "/contact": {
    title:
      "Contact Grow Karoo — Lalganj, Raebareli, Lucknow, Kanpur, Unnao, Fatehpur & Prayagraj",
    description:
      "Book a free consultation with Grow Karoo on WhatsApp (+91 95326 82449) or email (help@growkaroo.in). Serving Lalganj, Raebareli, Lucknow (Ashiyana & Gomti Nagar), Kanpur, Unnao, Beeghapur, Fatehpur & Prayagraj.",
    keywords:
      "contact Grow Karoo, digital marketing consultation Raebareli Lucknow Kanpur Prayagraj",
  },
  "/careers": {
    title: "Careers at Grow Karoo — Digital Marketing, Design & Dev Jobs",
    description:
      "Join Grow Karoo's remote-first team of developers, SEO specialists, performance marketers, designers and video editors working across Uttar Pradesh and India.",
    keywords: "digital marketing jobs Raebareli Lucknow Kanpur, Grow Karoo careers",
  },
  "/privacy": {
    title: "Privacy Policy — Grow Karoo",
    description: "Read Grow Karoo's privacy policy and how we protect client and visitor data.",
    keywords: "Grow Karoo privacy policy",
  },
  "/terms": {
    title: "Terms & Conditions — Grow Karoo",
    description: "Read Grow Karoo's terms of service for digital marketing, web and creative projects.",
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

  const finalTitle = title ?? routeMeta?.title ?? ROUTE_SEO["/"].title;
  const finalDesc = description ?? routeMeta?.description ?? ROUTE_SEO["/"].description;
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
