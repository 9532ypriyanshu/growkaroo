import { BRAND, LOCATION } from "../data/site";
import { MARKETING_AREAS } from "../data/marketingAreas";
import { SERVICES } from "../data/services";
import { WORK } from "../data/work";
import { POSTS } from "../data/posts";

type Page = {
  label: string;
  title: string;
  description: string;
  type?: string;
  image?: string;
  entity?: Record<string, unknown>;
};

const home = `${BRAND.site}/`;
const business = { "@id": `${home}#business` };
const website = { "@id": `${home}#website` };
const logo = BRAND.site + BRAND.logoMark;
const areaServed = [
  ...MARKETING_AREAS.map((area) => ({
    "@type": "Place",
    name: `${area.name}, Uttar Pradesh`,
  })),
  { "@type": "Country", name: "India" },
];

// The initial HTML and client-side navigation use the same catalogue of canonical pages.
const pages: Record<string, Page> = {
  "/": {
    label: "Home",
    title: "Digital Marketing & SEO Agency in Lucknow & UP | Grow Karoo",
    description: "Grow Karoo helps businesses in Lucknow (Gomti Nagar, Ashiyana), Raebareli, Kanpur & Prayagraj get enquiries via websites, local SEO, Meta ads & WhatsApp.",
  },
  "/about": {
    label: "About",
    type: "AboutPage",
    title: "About Grow Karoo | Digital Marketing & Web Design Agency",
    description: "Meet Grow Karoo’s team in Lalganj, Raebareli. Learn how our web developers, designers and digital marketing specialists work with businesses across India.",
  },
  "/services": {
    label: "Services",
    type: "CollectionPage",
    title: "SEO, Web Design & Digital Marketing Services | Grow Karoo",
    description: "Compare Grow Karoo’s website and app development, SEO, Meta ads, social media and creative services. See deliverables, starting prices and timelines.",
  },
  "/tech": {
    label: "Tech Stack",
    title: "Web Development Tech Stack & SEO Tools | Grow Karoo",
    description: "Explore the tools Grow Karoo uses for web and app development, SEO and analytics, from React and WordPress to Google Search Console and GA4.",
  },
  "/work": {
    label: "Case Studies",
    type: "CollectionPage",
    title: "Web Design & Digital Marketing Case Studies | Grow Karoo",
    description: "Explore Grow Karoo’s web design, SEO and lead generation projects. See each client’s challenge, the work delivered and the results they reported.",
  },
  "/pricing": {
    label: "Pricing",
    title: "Website, SEO & Digital Marketing Pricing | Grow Karoo",
    description: "Compare website costs, monthly SEO plans and digital marketing packages. Check what’s included and use Grow Karoo’s estimator to plan your budget.",
  },
  "/contact": {
    label: "Contact",
    type: "ContactPage",
    title: "Contact Grow Karoo | Free Digital Marketing Consultation",
    description: `Book a free 30-minute consultation and website audit. Call or WhatsApp Grow Karoo on ${BRAND.whatsappNumber} or email ${BRAND.email}.`,
  },
  "/reviews": {
    label: "Client Reviews",
    type: "CollectionPage",
    title: "Grow Karoo Reviews | Web Design & SEO Client Feedback",
    description: "Read client reviews of Grow Karoo’s website design, SEO, WhatsApp marketing and lead generation services. Filter by service or share your own experience.",
  },
  "/blog": {
    label: "Blog",
    type: "CollectionPage",
    title: "SEO, Website & Digital Marketing Blog | Grow Karoo",
    description: "Practical guides for Indian businesses on website costs, Google Maps visibility, WhatsApp marketing, Meta ads and improving mobile page speed.",
  },
  "/faq": {
    label: "FAQs",
    title: "Website, SEO & Digital Marketing FAQs | Grow Karoo",
    description: "Get answers about website delivery, SEO timelines, ad budgets, account ownership and monthly reporting before starting a project with Grow Karoo.",
  },
  "/careers": {
    label: "Careers",
    title: "Digital Agency Careers & Business Development | Grow Karoo",
    description: "Explore career opportunities at Grow Karoo. Review business development responsibilities, eligibility, commission examples and how to apply.",
  },
  "/privacy": {
    label: "Privacy Policy",
    title: "Privacy Policy & Data Protection | Grow Karoo",
    description: "Learn what information Grow Karoo collects when you contact us, how we use and store it, and how to request access, corrections or deletion.",
  },
  "/terms": {
    label: "Terms of Service & Refund Policy",
    title: "Terms of Service & Refund Policy | Grow Karoo",
    description: "Read Grow Karoo’s terms for website and marketing projects, including scope, payments, revisions, ownership, cancellations and refunds.",
  },
};

// Short, complete search snippets, rather than cutting the page introductions mid-sentence.
const serviceCopy: Record<string, [string, string]> = {
  "digital-marketing": ["Full-Service Digital Marketing in India", "Bring SEO, paid ads, social media and WhatsApp marketing into one plan with Grow Karoo. See what’s included in each monthly package."],
  "website-development": ["Website Design & Development Services", "Compare business websites, landing pages and online stores from Grow Karoo. Explore mobile design, SEO setup, integrations, pricing and support."],
  "app-development": ["Android & iOS App Development Services", "Plan a booking, catalogue or customer app for Android and iOS. See Grow Karoo’s development process, integrations, launch support and pricing."],
  seo: ["Local, Technical & On-Page SEO Services", "Explore technical SEO audits, content improvements and Google Business Profile optimisation. Compare Grow Karoo’s SEO plans and monthly reports."],
  "meta-ads": ["Facebook & Instagram Ads Management", "Find out how Grow Karoo manages Facebook and Instagram lead ads, from audience research and creative tests to WhatsApp enquiries and tracking."],
  "video-photo-production": ["Video Production, Photography & Editing", "Plan a brand film, product shoot or social media reel with Grow Karoo. Review on-site production, editing, delivery formats and package costs."],
  "social-media": ["Social Media Marketing & Management", "Compare Instagram, Facebook and LinkedIn marketing plans. See how Grow Karoo handles content calendars, design, publishing and performance reports."],
  "whatsapp-marketing": ["WhatsApp Marketing & Automation Services", "Set up WhatsApp Business with Grow Karoo. Explore customer opt-ins, approved message templates, automated replies, broadcasts and campaign pricing."],
  "graphic-design": ["Graphic Design, Logos & Brand Identity", "Explore logo design, brand kits, social media graphics and print artwork from Grow Karoo. Check packages, revision steps and source file delivery."],
  "lead-generation": ["Lead Generation & CRM Integration Services", "Connect landing pages and ad campaigns with WhatsApp and your CRM. See how Grow Karoo captures enquiries, routes leads and plans follow-up."],
};
for (const service of SERVICES) {
  const [subject, description] = serviceCopy[service.slug];
  pages[`/services/${service.slug}`] = {
    label: service.shortName, title: `${subject} | ${BRAND.name}`, description,
    image: `/fallbacks/${service.slug}.webp`,
    entity: { "@type": "Service", name: service.name, provider: business, areaServed },
  };
}

for (const area of MARKETING_AREAS) {
  const name = `Digital Marketing in ${area.name}`;
  pages[area.path] = {
    label: name, title: `${name} | ${BRAND.name}`, description: area.description,
    entity: {
      "@type": "Service", name, serviceType: "Digital marketing", provider: business,
      areaServed: { "@type": "Place", name: area.name, containedInPlace: { "@type": "State", name: LOCATION.region } },
    },
  };
}

const caseCopy: Record<string, [string, string]> = {
  "onkar-home-solution": ["Website & SEO", "How Onkar Home Solution connected a new website, local SEO, social content, WhatsApp campaigns and Meta ads to generate home service enquiries."],
  "indian-hospital": ["Healthcare SEO", "See how Indian Hospital reorganised its website around departments, doctors, timings and appointment requests, supported by technical and local SEO."],
  "95-funding-solution": ["Lead Generation", "Learn how 95 Funding Solution used individual service pages, an eligibility checklist and enquiry routing to help its team follow up with prospects."],
  "gurukul-computer-institute": ["Lead Ads", "See how Gurukul Computer Institute linked course pages, targeted ads, reels and WhatsApp replies to its admissions and counsellor follow-up process."],
  "anmol-enterprises": ["Web Design", "Explore the Anmol Enterprises website for institutional supplies, with a product catalogue, billing and portal information, and direct WhatsApp enquiries."],
};
for (const project of WORK) {
  const [topic, description] = caseCopy[project.slug];
  pages[`/work/${project.slug}`] = {
    label: project.client, title: `${project.client} ${topic} Case Study | ${BRAND.name}`, description,
    image: `/fallbacks/${project.slug}.webp`,
    entity: { "@type": "CreativeWork", name: `${project.client} Case Study`, creator: business },
  };
}

const guideTitles: Record<string, string> = {
  "website-cost-india-2025": "Business Website Cost in India: 2027 Guide",
  "local-seo-checklist": "Local SEO Checklist: 12 Google Maps Tips",
  "whatsapp-marketing-rules-india": "WhatsApp Marketing Rules: Consent & Templates",
  "meta-ads-lead-generation-guide": "Meta Ads: How to Lower Cost per Lead",
  "why-website-slow-on-mobile-data": "How to Fix a Slow Website on Mobile Data",
  "landing-page-vs-website": "Landing Page vs Website: Which Do You Need?",
};
for (const post of POSTS) {
  pages[`/blog/${post.slug}`] = {
    label: post.title, title: `${guideTitles[post.slug]} | ${BRAND.name}`, description: post.excerpt,
    image: `/blog/${post.slug}.webp`,
    entity: {
      "@type": "Article", headline: post.title, articleSection: post.category, publisher: business,
      author: { "@type": "Organization", name: post.author, parentOrganization: business },
    },
  };
}

export const pagePaths = Object.keys(pages);

function structuredData(path: string, page: Page, url: string, image: string) {
  // Use the published base and remote service area, not a separate office for every search location.
  const graph: Record<string, unknown>[] = [
    {
      ...business, "@type": "LocalBusiness", name: BRAND.name, url: home, logo, image: logo,
      telephone: BRAND.whatsappNumber.replace(/\s/g, ""), email: BRAND.email, sameAs: [BRAND.instagram],
      address: { "@type": "PostalAddress", addressLocality: LOCATION.locality, addressRegion: LOCATION.region, addressCountry: "IN" },
      openingHoursSpecification: [{
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00", closes: "19:00",
      }],
      areaServed,
    },
    { ...website, "@type": "WebSite", url: home, name: BRAND.name, publisher: business, inLanguage: "en-IN" },
  ];
  const webpage: Record<string, unknown> = {
    "@type": page.type ?? "WebPage", "@id": `${url}#webpage`, url, name: page.title, description: page.description,
    inLanguage: "en-IN", isPartOf: website, publisher: business,
  };
  if (path !== "/") {
    const parent = path.slice(0, path.lastIndexOf("/"));
    const trail = parent ? ["/", parent, path] : ["/", path];
    webpage.breadcrumb = { "@id": `${url}#breadcrumb` };
    graph.push({
      "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
      itemListElement: trail.map((part, i) => ({
        "@type": "ListItem", position: i + 1, name: pages[part].label, item: BRAND.site + part,
      })),
    });
  }
  if (page.entity) {
    webpage.mainEntity = { "@id": `${url}#main` };
    graph.push({ ...page.entity, "@id": `${url}#main`, url, description: page.description, image, mainEntityOfPage: { "@id": webpage["@id"] } });
  } else if (path === "/" || path === "/about" || path === "/contact") {
    webpage.mainEntity = business;
  }
  graph.push(webpage);
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

export function pageMetadata(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const page = pages[path];
  const canonical = BRAND.site + path;
  const title = page?.title ?? "Page Not Found | Grow Karoo";
  const description = page?.description ?? "This page is unavailable. Return to Grow Karoo or browse our digital marketing and website development services.";
  const image = page?.image ? BRAND.site + page.image : logo;
  const meta = [
    { name: "description", content: description },
    { name: "robots", content: page ? "index, follow, max-image-preview:large" : "noindex, follow" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: page?.entity?.["@type"] === "Article" ? "article" : "website" },
    { property: "og:image", content: image },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
  if (page) meta.push({ property: "og:url", content: canonical });
  const links = page ? [
    { rel: "canonical", href: canonical },
    { rel: "alternate", hrefLang: "en-IN", href: canonical },
    { rel: "alternate", hrefLang: "x-default", href: canonical },
  ] : [];
  return { title, description, meta, links, json: page ? structuredData(path, page, canonical, image) : null };
}
