export type Work = {
  slug: string;
  client: string;
  industry: string;
  icon: string;
  image: string;
  services: string[];
  duration: string;
  tech: string[];
  summary: string;
  challenge: string;
  approach: { t: string; d: string }[];
  deliverables: string[];
  results: { v: string; l: string; note: string }[];
  quote: string;
  quoteBy: string;
  next: string;
};

export const WORK: Work[] = [
  {
    slug: "onkar-home-solution",
    client: "Onkar Home Solution",
    industry: "Home Services",
    icon: "house",
    image: "https://suryashaktisolar.in/images/Premium%20Equipment%20Selection.jpg",
    services: ["Website Design", "SEO", "Social Media", "WhatsApp Marketing", "Meta Ads"],
    duration: "Ongoing partnership",
    tech: ["WordPress", "Cloudflare", "Rank Math", "GA4", "Meta Pixel", "WATI", "Canva", "Google Sheets"],
    summary:
      "A home-services business moved from word-of-mouth to a connected digital system — website, local search, social content, WhatsApp campaigns and lead ads.",
    challenge:
      "The business depended almost entirely on referrals. There was no website, no Google Business Profile and no way for a new customer to see the range of services or past work. Enquiries came through personal phone calls and a WhatsApp group, so nothing was tracked and nobody could say which activity produced a call.",
    approach: [
      { t: "Discovery & service mapping", d: "We listed every service, the areas served and the questions customers asked most before booking." },
      { t: "Website with service pages", d: "A fast, mobile-first site with one page per service, a work gallery, sticky call and WhatsApp buttons and a simple enquiry form." },
      { t: "Local search foundation", d: "Google Business Profile setup and optimisation, service-area pages, citation cleanup and a review request flow after each job." },
      { t: "Social + WhatsApp rhythm", d: "A monthly content calendar of completed jobs, tips and offers, plus a WhatsApp catalogue and broadcast offers to opted-in customers." },
      { t: "Meta lead campaigns", d: "Lead ads and click-to-WhatsApp campaigns for high-intent services, with retargeting for website visitors." },
    ],
    deliverables: [
      "5 core pages + individual service pages",
      "Google Business Profile optimisation",
      "Local citation cleanup",
      "Monthly social content calendar",
      "WhatsApp Business catalogue and templates",
      "Meta lead campaigns with pixel tracking",
      "Lead sheet with source tags",
      "Team training on enquiry handling",
    ],
    results: [
      { v: "Weekly", l: "Enquiries from website and WhatsApp", note: "Reported by client" },
      { v: "Local", l: "Visibility for core service searches", note: "Observed in Search Console" },
      { v: "< 15 min", l: "Average first response during working hours", note: "Reported by client" },
      { v: "4 channels", l: "Connected to one lead sheet", note: "Website, Google, social, ads" },
    ],
    quote:
      "Earlier we got calls only when someone referred us. Now customers find us on Google, look at our work on the website and message us directly on WhatsApp. Everything is explained in simple language.",
    quoteBy: "Owner, Onkar Home Solution",
    next: "Next phase: Google Search ads for emergency-intent keywords and a structured referral programme for existing customers.",
  },
  {
    slug: "indian-hospital",
    client: "Indian Hospital",
    industry: "Healthcare",
    icon: "hospital",
    image: "https://hospital.kims.ac.in/wp-content/uploads/2024/09/icu-3-1024x575.jpg",
    services: ["Website Design", "SEO", "Digital Marketing"],
    duration: "Project + ongoing SEO",
    tech: ["WordPress", "Custom post types", "Schema (MedicalOrganization)", "Cloudflare", "GA4", "Google Business Profile", "PageSpeed Insights"],
    summary:
      "A hospital website rebuilt around patient questions — departments, doctors, timings, directions and appointment requests — with technical SEO and local visibility.",
    challenge:
      "The old site was a single page with a phone number. Patients could not find department information, doctor timings or directions, and pages took over eight seconds to load on mobile data. The hospital wanted better patient access and visibility for speciality searches without making medical claims.",
    approach: [
      { t: "Information architecture", d: "We restructured the site around how patients think: departments, doctors, facilities, visiting hours, directions and contact." },
      { t: "20+ page build", d: "Department pages, doctor profiles with timings, facility pages, an appointment request form and a WhatsApp option." },
      { t: "Technical SEO", d: "Schema for organisation, physicians and FAQs; clean URLs; internal linking; image optimisation and Core Web Vitals work." },
      { t: "Local presence", d: "Google Business Profile optimisation with departments, photos, Q&A and a review response routine." },
      { t: "Staff enablement", d: "A simple CMS setup so the front desk can update notices, timings and doctors without a developer." },
    ],
    deliverables: [
      "20+ page hospital website",
      "Department and doctor pages",
      "Appointment request form + WhatsApp",
      "Schema markup",
      "Speed and Core Web Vitals optimisation",
      "Google Business Profile optimisation",
      "Local SEO foundation",
      "Staff training and documentation",
    ],
    results: [
      { v: "Faster", l: "Mobile load time after optimisation", note: "Measured before/after" },
      { v: "Indexed", l: "Department-wise pages in Google", note: "Search Console" },
      { v: "2 paths", l: "Appointment requests via form and WhatsApp", note: "Tracked as events" },
      { v: "Self-serve", l: "Staff update timings and notices", note: "After training" },
    ],
    quote:
      "Patients now call after reading the department page itself. Our front desk gets fewer 'where is the hospital' calls, and the team can update doctor timings themselves.",
    quoteBy: "Administration, Indian Hospital",
    next: "Next phase: doctor-specific content, health-awareness content calendar and structured review collection.",
  },
  {
    slug: "95-funding-solution",
    client: "95 Funding Solution",
    industry: "Financial Services",
    icon: "landmark",
    image: "https://etedge-insights.com/wp-content/uploads/2024/09/banking.jpg",
    services: ["Website Design", "Lead Generation", "Meta Ads"],
    duration: "Project + campaigns",
    tech: ["WordPress", "Custom forms", "Meta Lead Ads", "Google Sheets", "GA4", "WhatsApp Business"],
    summary:
      "A trust-sensitive finance business got service-wise pages, an eligibility checklist lead magnet and enquiry flows that capture and route every lead.",
    challenge:
      "Funding products are complex and trust-sensitive. The business had no structured online explanation of what it offered, and leads from referrals were not captured or followed up systematically, so opportunities were lost between calls.",
    approach: [
      { t: "Service-wise pages in plain language", d: "Each funding option explained with who it is for, typical documents, process steps and timelines — without jargon." },
      { t: "Trust elements", d: "Process timeline, document checklist, FAQ section and clear contact paths." },
      { t: "Lead magnet", d: "An eligibility checklist that visitors download in exchange for contact details." },
      { t: "Enquiry routing", d: "Forms and WhatsApp CTAs with pre-filled messages, routed into a shared lead sheet with source tags." },
      { t: "Targeted campaigns", d: "Meta lead ads aimed at business owners rather than a general audience, with qualifying questions." },
    ],
    deliverables: [
      "Service-wise website pages",
      "Eligibility checklist lead magnet",
      "Enquiry form + WhatsApp CTAs",
      "Lead sheet with source tracking",
      "Meta lead campaigns",
      "FAQ and process content",
      "Follow-up script for the sales team",
    ],
    results: [
      { v: "Prepared", l: "Prospects arrive with documents ready", note: "Reported by client" },
      { v: "1 sheet", l: "All enquiries captured with source tags", note: "Website, WhatsApp, ads" },
      { v: "Fewer", l: "Repeated basic questions on calls", note: "Reported by client" },
      { v: "Targeted", l: "Campaigns focused on business owners", note: "Audience refinement" },
    ],
    quote:
      "Customers used to ask the same five questions again and again. Now they read the page and come prepared. Our team spends time on real cases instead of explaining basics.",
    quoteBy: "Director, 95 Funding Solution",
    next: "Next phase: content marketing for long-tail funding queries and a referral partner page.",
  },
  {
    slug: "gurukul-computer-institute",
    client: "Gurukul Computer Institute",
    industry: "Education",
    icon: "graduation-cap",
    image: "https://aictdarbhanga.in/images/photos/1.jpg",
    services: ["Website Design", "Social Media", "Lead Generation", "Meta Ads", "WhatsApp Marketing"],
    duration: "Admission-season campaigns",
    tech: ["WordPress", "Meta Ads", "Canva", "WhatsApp Business", "Google Sheets", "GA4"],
    summary:
      "An education institute built a predictable admission funnel — course pages, landing page, reels, radius-targeted ads, WhatsApp auto-reply and a counsellor follow-up routine.",
    challenge:
      "Admissions were seasonal and mostly walk-in. The institute wanted predictable enquiry flow during admission months and better visibility among students and parents in surrounding areas.",
    approach: [
      { t: "Course pages", d: "One page per course with syllabus, duration, batch timings, fee indication and career outcomes." },
      { t: "Admission landing page", d: "A focused page with the admission offer, form and WhatsApp button, built for campaign traffic." },
      { t: "Social content", d: "Reels and carousels covering course highlights, student work, institute facilities and admission deadlines." },
      { t: "Radius-targeted ads", d: "Meta lead campaigns targeting students and parents within a set distance of the institute." },
      { t: "WhatsApp + follow-up", d: "Instant auto-reply with brochure, plus a lead sheet and a counsellor script with same-day calling." },
    ],
    deliverables: [
      "Course-wise pages",
      "Admission landing page",
      "Monthly reels and carousels",
      "Meta lead campaigns",
      "WhatsApp auto-reply with brochure",
      "Lead sheet with course preference",
      "Counsellor follow-up script",
    ],
    results: [
      { v: "Course-wise", l: "Pages for each programme", note: "SEO + campaign ready" },
      { v: "Structured", l: "Enquiries with course preference captured", note: "Lead sheet" },
      { v: "Same-day", l: "Counsellor follow-up routine", note: "Reported by client" },
      { v: "Consistent", l: "Content through admission season", note: "Publishing calendar" },
    ],
    quote:
      "During admission season we now have a clear list of interested students with their course preference. Our counsellors call them the same day.",
    quoteBy: "Centre Head, Gurukul Computer Institute",
    next: "Next phase: alumni stories, placement-focused content and a referral scheme for existing students.",
  },
  {
    slug: "anmol-enterprises",
    client: "Anmol Enterprises",
    industry: "Institutional & Government Supplies",
    icon: "landmark",
    image: "https://cbmimpex.com/assets/images/themes/government-supply.jpg",
    services: ["Website Design"],
    duration: "Website project",
    tech: ["Live website", "WhatsApp CTA"],
    summary:
      "A live website for Anmol Enterprises presenting institutional and government supply solutions — with catalog, billing & portals, gallery, about and contact sections, and direct WhatsApp enquiry.",
    challenge:
      "A supplier serving schools, institutions and government departments needs to present its catalog, billing readiness, portal compatibility and service area clearly, so buyers can quickly understand what is supplied and how to enquire.",
    approach: [
      { t: "Clear supply positioning", d: "The homepage headline presents institutional & government supplies and complete supply solutions for schools, institutions and government departments, as shown on the live site." },
      { t: "Catalog & enquiry paths", d: "Header and hero include Catalog, WhatsApp, Gallery, About Us and Contact, along with 'Browse Catalog' and 'Chat on WhatsApp' calls-to-action visible on the homepage." },
      { t: "Billing & portal information", d: "Billing & Portals is a dedicated section, and the homepage highlights PFMS, SPARSH, GeM orders, online payment modes and GST invoice information." },
      { t: "Local service area", d: "The homepage states serving Lalganj, Raebareli and surrounding districts, with Raebareli & nearby dispatch and direct WhatsApp support highlighted." },
    ],
    deliverables: [
      "Live website homepage — anmolenterprises.store",
      "Catalog, Billing & Portals, Gallery, About Us and Contact sections",
      "Browse Catalog and Chat on WhatsApp calls-to-action",
      "GST billing and portal-readiness highlights on the homepage",
    ],
    results: [
      { v: "Live site", l: "Homepage with catalog, billing & portals, gallery and contact sections", note: "As seen on the client website" },
      { v: "GST-ready", l: "GST billing and GeM · PFMS · SPARSH readiness highlighted on the homepage", note: "As stated on the client website" },
    ],
    quote:
      "Complete supply solutions for schools, institutions and government departments — from CCTV & security systems to printing, stationery, TLM materials, sports kits and educational equipment, with GST-compliant billing.",
    quoteBy: "Project overview — from the client website (anmolenterprises.store)",
    next: "No outcome figures are published for this project. For current details, visit anmolenterprises.store or enquire directly with the business.",
  },
];

export const getWork = (slug?: string) => WORK.find((w) => w.slug === slug);