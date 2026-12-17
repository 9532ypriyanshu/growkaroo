export type ServicePackage = {
  name: string;
  price: number;
  unit: "one-time" | "/month";
  popular?: boolean;
  desc: string;
  features: string[];
};

export type Service = {
  slug: string;
  num: string;
  name: string;
  shortName: string;
  icon: string;
  category: "Growth" | "Build" | "Creative" | "Ads & Leads";
  tagline: string;
  summary: string;
  startingAt: number;
  priceUnit: string;
  timeline: string;
  highlights: string[];
  idealFor: string[];
  intro: string[];
  problems: { p: string; s: string }[];
  deliverables: { t: string; d: string }[];
  process: { n: string; t: string; dur: string; d: string }[];
  tools: string[];
  kpis: { t: string; d: string }[];
  packages: ServicePackage[];
  addons: { t: string; p: string }[];
  faqs: { q: string; a: string }[];
  work: string[];
  image?: string;
};