export type Post = {
  slug: string;
  title: string;
  category: string;
  read: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
};

export const POSTS: Post[] = [
  {
    slug: "website-cost-india-2025",
    title: "How much does a business website cost in India in 2027?",
    category: "Website",
    read: "7 min read",
    date: "Updated Dec 2026 · for 2027",
    author: "Web Development Team",
    excerpt:
      "2027 planning estimates (clearly labelled, not quotes): realistic price bands, what drives the cost, hidden recurring expenses, and how to compare two quotations fairly.",
    content: `
      <p>Ask ten agencies for a website quote and you will get ten different numbers — from ₹8,000 to ₹2,00,000 for what sounds like the same thing. The gap is not always greed. It usually comes down to scope, stack and how much custom work is involved.</p>
      <p><strong>For 2027 planning:</strong> the ranges below are <strong>planning estimates</strong> based on current market pricing — they are not quotations, and actual 2027 prices may change. For Grow Karoo's own verified current packages, see the <a href="/pricing">pricing page</a> (Starter Website from ₹14,999 one-time). Domain and hosting are always billed at actuals, in your name.</p>
      <h2>What actually decides the cost</h2>
      <ul>
        <li><strong>Number of unique page designs.</strong> Ten pages built from one template cost far less than ten bespoke layouts.</li>
        <li><strong>Content readiness.</strong> If copy and photos must be created, that is real work — writing is often 20–30% of a project.</li>
        <li><strong>Technology.</strong> A WordPress site is cheaper to build and maintain than a custom Next.js application.</li>
        <li><strong>Integrations.</strong> CRM, payment gateways, booking systems and multilingual content all add complexity.</li>
        <li><strong>Quality of engineering.</strong> Speed optimisation, accessibility, QA and security are where cheap quotes usually cut corners.</li>
      </ul>
      <h2>Realistic price bands (planning estimates)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Type</th><th>Typical range</th><th>Best for</th></tr></thead>
        <tbody>
          <tr><td>Landing page</td><td>₹5,000 – ₹15,000</td><td>One campaign, one offer, paid traffic</td></tr>
          <tr><td>Brochure site (3–5 pages)</td><td>₹8,000 – ₹20,000</td><td>New businesses needing credibility</td></tr>
          <tr><td>Business site (8–15 pages, CMS)</td><td>₹20,000 – ₹50,000</td><td>Established businesses, SEO-ready</td></tr>
          <tr><td>Custom site / web app</td><td>₹50,000 – ₹1,50,000+</td><td>Custom workflows, integrations, scale</td></tr>
          <tr><td>E-commerce</td><td>₹40,000 – ₹2,00,000+</td><td>Product sales with payments and shipping</td></tr>
        </tbody>
      </table></div>
      <h2>The costs nobody mentions</h2>
      <ul>
        <li><strong>Domain:</strong> roughly ₹800–₹1,200 per year for a .com or .in domain.</li>
        <li><strong>Hosting:</strong> ₹1,500–₹6,000 per year for small sites; more for high traffic.</li>
        <li><strong>Maintenance:</strong> ₹2,000–₹5,000 per month if you want updates, backups and security handled.</li>
        <li><strong>Content and photos:</strong> ₹500–₹1,500 per page if you need professional writing.</li>
        <li><strong>Premium plugins or themes:</strong> usually ₹2,000–₹10,000 per year for commercial sites.</li>
      </ul>
      <h2>How to compare two quotations fairly</h2>
      <ol>
        <li>Does the quote include content writing, or only placing your text?</li>
        <li>Is speed optimisation and on-page SEO included, or sold later as an add-on?</li>
        <li>How many revision rounds are included, and what happens after?</li>
        <li>Who owns the domain, hosting, code and content at the end?</li>
        <li>Is there a support window after launch, and what does it cover?</li>
        <li>Is the timeline dated, with clear dependencies on you?</li>
      </ol>
      <blockquote>A cheap website that nobody can find and that takes eight seconds to load is more expensive than a reasonably priced one that brings enquiries.</blockquote>
      <h2>Where you can save without regretting it</h2>
      <p>Start with fewer pages, use a proven design system, write your own content if you can, and avoid custom features you do not need yet. Spend the saved budget on speed, clear copy and SEO — the three things that actually produce enquiries.</p>
      <p>If you are unsure what your business needs, our <a href="/services/website-development">website design service page</a> lists exactly what is included at each price point, and our <a href="/pricing">cost estimator</a> lets you build a rough budget yourself.</p>`,
  },
  {
    slug: "local-seo-checklist",
    title: "Local SEO checklist: 12 things that help you show up on Google Maps",
    category: "SEO",
    read: "6 min read",
    date: "Updated Dec 2026 · for 2027",
    author: "SEO Team",
    excerpt:
      "A practical, India-focused checklist for the Google Business Profile and website signals that decide whether you appear in local searches.",
    content: `
      <p>When someone searches "dentist near me" or "home cleaning in [city]", Google shows a map with three businesses. Those three positions receive a large share of the calls. Getting there is not luck — it is a checklist.</p>
      <p><strong>For 2027 planning:</strong> Google says local ranking is based mainly on relevance, distance and prominence, but the exact formula is not public and profile features change over time. Treat this checklist as current best practice — confirm feature availability in official Google Business Profile Help before relying on any single tip.</p>
      <h2>Google Business Profile (the biggest lever)</h2>
      <ol>
        <li><strong>Claim and verify your profile.</strong> An unverified profile will not rank properly.</li>
        <li><strong>Choose the right primary category.</strong> "Hospital" and "Dental clinic" are different categories with different competition.</li>
        <li><strong>Add every relevant secondary category.</strong> But do not add categories you do not serve.</li>
        <li><strong>Keep name, address and phone identical everywhere.</strong> Even small differences (Rd vs Road) weaken trust signals.</li>
        <li><strong>List services with descriptions and prices.</strong> This is free real estate most businesses ignore.</li>
        <li><strong>Upload real photos regularly.</strong> Shop front, team, work in progress, interior — not stock images.</li>
        <li><strong>Publish posts weekly.</strong> Offers, updates and events keep the profile active.</li>
        <li><strong>Answer questions in the Q&amp;A section.</strong> Seed the common questions yourself.</li>
      </ol>
      <h2>Reviews — the strongest ranking and conversion signal</h2>
      <p>Ask every satisfied customer for a review, in person or by WhatsApp, with a direct link. Respond to every review, including negative ones, calmly and specifically. Never buy reviews — Google removes them and can suspend the profile.</p>
      <h2>Website signals</h2>
      <ol start="9">
        <li><strong>Create a page per service + city.</strong> "AC repair in [city]" as its own page, not a line on the homepage.</li>
        <li><strong>Add LocalBusiness schema.</strong> It tells Google your name, address, hours and service area in a machine-readable way.</li>
        <li><strong>Build local citations.</strong> Justdial, IndiaMART, Sulekha, Yelp and industry directories — with consistent details.</li>
        <li><strong>Make the site fast on mobile data.</strong> Speed affects both rankings and whether visitors stay.</li>
      </ol>
      <h2>Track what matters</h2>
      <p>Inside your Google Business Profile you can see calls, direction requests and website clicks. Combine that with call tracking and form tracking, and you will know exactly how much local SEO is worth to your business.</p>
      <p>Want this done for you? See our <a href="/services/seo">SEO service</a> or start with a one-time technical audit.</p>`,
  },
  {
    slug: "whatsapp-marketing-rules-india",
    title: "WhatsApp marketing rules: opt-in, templates and what gets numbers banned",
    category: "WhatsApp",
    read: "6 min read",
    date: "Updated Dec 2026 · for 2027",
    author: "Messaging Team",
    excerpt:
      "Everything a business owner must know before broadcasting to customers — consent, approved templates, the 24-hour rule and safe frequency.",
    content: `
      <p>WhatsApp is the highest-attention channel in India. It is also the easiest one to lose. Numbers get banned every day for bulk messaging to people who never asked to hear from the business.</p>
      <p><strong>Checked for 2027 planning:</strong> as of late 2026, WhatsApp's business policy still centres on opt-in consent, approved message templates and the 24-hour customer service window. Meta's pricing categories and platform rules do change — confirm the current policy in your WhatsApp Business dashboard or with your provider before a 2027 campaign.</p>
      <h2>Rule 1: You need permission</h2>
      <p>Contacts must have opted in to receive messages from you. Practical ways to collect consent: a checkbox on your website form, a QR code at the counter, an admission or appointment form, or verbal consent recorded by staff. Keep a record of when and how consent was given.</p>
      <h2>Rule 2: Marketing messages need approved templates</h2>
      <p>On the official API, any message you send outside the 24-hour customer service window must use a pre-approved template. Templates with spammy language, misleading claims or excessive formatting get rejected. Keep them clear, personal and useful.</p>
      <h2>Rule 3: The 24-hour window</h2>
      <p>When a customer messages you, you can reply freely for 24 hours. After that, you must use a template again. This is why fast responses matter — replying inside the window is both cheaper and more flexible.</p>
      <h2>Rule 4: Make opting out effortless</h2>
      <p>Include a simple opt-out instruction ("Reply STOP to unsubscribe") and honour it immediately. High opt-out rates are a signal that you are messaging too often or too irrelevantly.</p>
      <h2>What actually gets numbers banned</h2>
      <ul>
        <li>Bulk messaging to purchased or scraped lists.</li>
        <li>Very high broadcast volume on a brand-new number.</li>
        <li>Low-quality templates or messages that look like phishing.</li>
        <li>Ignoring opt-outs and user reports.</li>
        <li>Using unofficial "bulk sender" tools that automate the normal app.</li>
      </ul>
      <h2>Safe frequency</h2>
      <p>For most businesses, two to four broadcasts a month is plenty. Mix offers with genuinely useful updates — reminders, service tips, festive greetings — so the list stays warm.</p>
      <h2>App or API?</h2>
      <p>The free WhatsApp Business app is fine for manual conversations and small broadcasts. The API is needed for automation, shared inboxes, CRM sync and higher volume. Our <a href="/services/whatsapp-marketing">WhatsApp marketing service</a> helps you choose and set up the right one.</p>`,
  },
  {
    slug: "meta-ads-lead-generation-guide",
    title: "Meta ads for lead generation: what actually lowers cost per lead",
    category: "Ads",
    read: "8 min read",
    date: "Updated Dec 2026 · for 2027",
    author: "Performance Marketing Team",
    excerpt:
      "Offer, creative, audience and response speed — the four levers that decide your cost per lead, explained without jargon.",
    content: `
      <p>When cost per lead is too high, most people blame targeting. In practice, the offer and the creative are usually the bigger levers.</p>
      <h2>1. Fix the offer first</h2>
      <p>"Contact us for services" is not an offer. "Free 30-minute consultation + written quote" is. The more specific and lower-risk the offer feels, the cheaper your leads become. Test at least two offers side by side.</p>
      <h2>2. Creative is the new targeting</h2>
      <p>Meta's algorithm finds your audience based on who responds to your creative. That means one strong creative often beats ten audiences. Use real photos, real people and a clear visual hook in the first second. Refresh creatives every 2–4 weeks before fatigue sets in.</p>
      <h2>3. Choose the right capture method</h2>
      <ul>
        <li><strong>Instant forms</strong> give the cheapest leads but lower quality. Add qualifying questions.</li>
        <li><strong>Landing pages</strong> cost more per lead but pre-sell the offer and filter better.</li>
        <li><strong>Click-to-WhatsApp</strong> is ideal in India — conversations start instantly and you can qualify in chat.</li>
      </ul>
      <h2>4. Speed of response decides profit</h2>
      <p>Leads answered within minutes usually convert much better than leads answered after an hour — treat fast response as a planning guideline, not a guarantee. Set up an instant WhatsApp auto-reply, and give your team a response SLA. This single change often improves results more than any ad tweak.</p>
      <h2>5. Separate prospecting from retargeting</h2>
      <p>Never mix cold audiences with warm ones in the same ad set. Retarget website visitors, video viewers and page engagers with proof — reviews, case studies, before-and-after — and exclude people who already enquired.</p>
      <h2>6. Budget and patience</h2>
      <p>As a planning estimate (actual costs vary by industry, city and season), give each test at least ₹3,000–₹5,000 and 4–7 days before judging. Avoid making daily changes — that resets learning. Scale winners by 20–30% at a time.</p>
      <h2>Metrics that matter</h2>
      <p>Cost per lead, cost per qualified lead, lead-to-sale rate and cost per customer. Reach and impressions are diagnostics, not goals. If you want this managed end to end, see our <a href="/services/lead-generation">lead generation service</a>.</p>`,
  },
  {
    slug: "why-website-slow-on-mobile-data",
    title: "Why your website is slow on mobile data — and how to fix it",
    category: "Website",
    read: "6 min read",
    date: "Updated Dec 2026 · for 2027",
    author: "Web Development Team",
    excerpt:
      "Most Indian visitors browse on 4G with mid-range phones. Here are the seven usual culprits and what to do about each.",
    content: `
      <p>A site that loads in two seconds on office Wi-Fi can take nine seconds on a mid-range Android phone on 4G. That difference decides whether a customer stays or taps back.</p>
      <h2>The seven usual culprits</h2>
      <ol>
        <li><strong>Uncompressed images.</strong> A 3 MB hero photo is the single most common problem. Convert to WebP and serve responsive sizes.</li>
        <li><strong>Too many plugins and scripts.</strong> Every plugin adds requests. Audit and remove what you do not need.</li>
        <li><strong>Render-blocking CSS and JavaScript.</strong> Load critical styles first and defer everything else.</li>
        <li><strong>Web fonts.</strong> Use one or two weights, preload them and use <code>font-display: swap</code>.</li>
        <li><strong>Cheap shared hosting.</strong> Server response time matters. If TTFB is over 600 ms, hosting is often the cause.</li>
        <li><strong>No caching or CDN.</strong> Cache pages and serve them from an edge location close to your visitors.</li>
        <li><strong>Third-party widgets.</strong> Chat bubbles, heatmaps, social embeds and multiple tracking pixels stack up quickly.</li>
      </ol>
      <h2>How to measure properly</h2>
      <p>Test with Google PageSpeed Insights (it simulates a mid-range Android on 4G), then verify on a real phone with mobile data. Look at Largest Contentful Paint — aim for under 2.5 seconds — and Cumulative Layout Shift, which should stay under 0.1. These are Google's current Core Web Vitals thresholds; confirm the latest thresholds on web.dev when planning for 2027, as standards can be updated.</p>
      <h2>What to do first</h2>
      <p>Compress images, remove unused plugins, enable caching and a CDN, and delete third-party scripts you do not need. These four steps fix most sites. If you want us to handle it, our speed optimisation add-on covers the full checklist.</p>`,
  },
  {
    slug: "landing-page-vs-website",
    title: "Landing page vs full website: which one do you need first?",
    category: "Strategy",
    read: "5 min read",
    date: "Updated Dec 2026 · for 2027",
    author: "Strategy Team",
    excerpt:
      "When a single landing page is enough, when you need a full site, and why the hybrid approach is usually the smartest starting point.",
    content: `
      <p>Not every business needs a ten-page website on day one. Sometimes a single focused page is the right investment — and sometimes it is a costly detour.</p>
      <h2>When a landing page is enough</h2>
      <ul>
        <li>You are running paid ads for one specific offer.</li>
        <li>You are validating a new service or market.</li>
        <li>Your customers decide quickly (repairs, cleaning, small-ticket services).</li>
        <li>You already have a main website and need a page just for a campaign.</li>
      </ul>
      <h2>When you need a full website</h2>
      <ul>
        <li>You sell multiple services that need explanation.</li>
        <li>SEO is part of your plan — you need service and city pages.</li>
        <li>Trust matters: healthcare, finance, education, B2B.</li>
        <li>You want to publish blogs, case studies or updates.</li>
        <li>Customers compare you with competitors before deciding.</li>
      </ul>
      <h2>The hybrid approach</h2>
      <p>Build a small but complete website (home, about, services, contact) and add dedicated landing pages for each campaign. Your ads point to the landing page; your organic traffic lands on the website. Both feed the same WhatsApp and form flows.</p>
      <h2>Cost comparison</h2>
      <p>As planning estimates (not quotations), a landing page is often budgeted at ₹5,000–₹15,000 and a small business website at ₹15,000–₹30,000 — confirm current pricing before committing. If you know you will need SEO within a year, starting with the website saves rebuilding later.</p>
      <p>Still unsure? Take the 60-second <a href="/services">service finder</a> or message us — we will tell you honestly if a landing page is enough.</p>`,
  },
];

export const getPost = (slug?: string) => POSTS.find((p) => p.slug === slug);