export type Post = {
  slug: string;
  title: string;
  photo: { id: string; alt: string; focusY?: number };
  category: string;
  topics: string[];
  read: string;
  date: string;
  author: string;
  excerpt: string;
  sections: { question: string; answer: string }[];
};

export function unsplashCover({ photo }: Post) {
  return `https://images.unsplash.com/photo-${photo.id}?auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=${photo.focusY ?? 0.5}&w=1280&h=635&q=83`;
}

export const POSTS: Post[] = [
  {
    slug: "website-cost-india-2025",
    title: "How much does a business website cost in India in 2027?",
    photo: { id: "1563013544-824ae1b704d3", alt: "A customer holding a payment card while working on a laptop", focusY: 0.43 },
    category: "Website",
    topics: ["Web Design", "Pricing", "Ecommerce"],
    read: "5 min read",
    date: "Updated Dec 2026 · for 2027",
    author: "Web Development Team",
    excerpt:
      "For 2027 planning, allow ₹8,000–₹20,000 for a simple brochure site or ₹20,000–₹50,000 for a larger, editable site. Here’s what those estimates leave out.",
    sections: [
      {
        question: "Which website budget fits my business?",
        answer: `
      <p>Start with the most important thing a customer should be able to do. A bakery that takes orders over the phone needs a menu, opening hours and a call button. A bakery that accepts custom cakes online needs options for size, flavour, delivery slots and payment. Both might ask for a five-page website, but the second one needs a working order system.</p>
      <p>Use these <strong>illustrative 2027 planning ranges</strong> to decide which type of build to ask about. They are not quotations. Confirm the scope, taxes and recurring fees in writing before committing.</p>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Website budget examples"><table>
        <thead><tr><th>Type</th><th>Build estimate</th><th>Best for</th></tr></thead>
        <tbody>
          <tr><td>Landing page</td><td>₹5,000 – ₹15,000</td><td>One campaign, one offer, paid traffic</td></tr>
          <tr><td>Brochure site (3–5 pages)</td><td>₹8,000 – ₹20,000</td><td>New businesses needing credibility</td></tr>
          <tr><td>Business site (8–15 pages, CMS)</td><td>₹20,000 – ₹50,000</td><td>Established businesses, SEO-ready</td></tr>
          <tr><td>Custom site / web app</td><td>₹50,000 – ₹1,50,000+</td><td>Custom workflows, integrations, scale</td></tr>
          <tr><td>E-commerce</td><td>₹40,000 – ₹2,00,000+</td><td>Product sales with payments and shipping</td></tr>
        </tbody>
      </table></div>
      <p>A CMS is a content management system. It lets staff edit information such as fees or course dates without paying a developer for every change. Ask to see someone make one of those edits before you decide.</p>`,
      },
      {
        question: "Why can two five-page quotes be so different?",
        answer: `
      <p>Count the <strong>different layouts and tasks</strong>, not just the pages. Reusing a service template five times is different from designing a home page, a filterable catalogue, a booking calendar, an account area and a checkout.</p>
      <ul>
        <li><strong>Content:</strong> placing your finished copy is different from interviewing your team, writing the pages and sourcing photographs. Agree on who supplies each item.</li>
        <li><strong>Connections:</strong> a form that emails the owner is simpler than one that checks availability, assigns a salesperson and sends a confirmation.</li>
        <li><strong>Testing:</strong> ask which phones and browsers will be checked. Include form delivery, errors, slow connections and keyboard navigation in the sign-off.</li>
      </ul>
      <p>Send both agencies one example of the complete customer journey. Ask each to mark which steps are included, optional or your responsibility. The differences are usually easy to spot.</p>`,
      },
      {
        question: "What will I pay in year one and at renewal?",
        answer: `
      <p>Separate the build from annual renewals, monthly support and one-off extras. Ask for renewal rates rather than introductory offers. Check whether hosting already includes backups or software licences before adding them a second time.</p>
      <blockquote>Example: a ₹20,000 build + ₹1,000 for the domain + ₹3,000 for hosting + ₹4,000 for copy comes to ₹28,000 in year one. An optional ₹2,000 monthly maintenance plan adds ₹24,000, taking the total to ₹52,000 before taxes.</blockquote>
      <p>In that example, the second year would cost ₹4,000 without maintenance or ₹28,000 with it, assuming unchanged rates and no new work. Add separate lines for business email, premium plugins or additional languages if you need them. If you decline support, name the person who will run updates, check backups and fix broken forms.</p>`,
      },
      {
        question: "What makes an ecommerce store more expensive?",
        answer: `
      <p>A store has to handle more than the successful sale. A shirt in four sizes and three colours can require twelve stock records. Someone has to prepare those records, connect the right photos, set delivery charges and decide what happens if a size sells out during checkout.</p>
      <p>Ask for a price for the first batch of products and a separate rate for future imports. Include a test order, declined payment, cancellation, refund and stock correction in the handover. List the platform subscription and any per-order payment or shipping charges separately from the website build. That lets you model costs at both ten and a hundred orders per month.</p>`,
      },
      {
        question: "How do I compare quotations and protect ownership?",
        answer: `
      <p>Ask each supplier to fill in the same short brief. A quotation that says “SEO included” or “full support” needs a specific deliverable beside it.</p>
      <ol>
        <li><strong>Writing:</strong> list the pages the supplier writes and the ones you supply, including product descriptions.</li>
        <li><strong>Search and speed:</strong> ask for page titles, descriptions, a sitemap and a mobile test report. Ongoing search work is a separate decision.</li>
        <li><strong>Revisions:</strong> define a round as one consolidated list of changes, agree on the number included and price additional rounds.</li>
        <li><strong>Ownership:</strong> register the domain and hosting in an account your business controls. Get the source files or an export, admin access and a list of third-party licence restrictions.</li>
        <li><strong>Support:</strong> distinguish fixes for agreed features from paid new work. Record the support period, contact person and response time.</li>
        <li><strong>Timeline:</strong> put dates against design approval, content delivery, testing and launch. Note how a missed approval affects the launch date.</li>
      </ol>`,
      },
      {
        question: "Where can I save without paying twice later?",
        answer: `
      <p>Launch the pages that answer a buying question first: what you do, whom you serve, evidence of your work and how to enquire. Start with one reusable service layout, supply accurate photos and postpone features such as a customer portal until your staff can describe a real task it would replace.</p>
      <p>Keep the domain, mobile layout, contact forms, basic search setup and handover in the first phase. Before the final payment, send an enquiry from your own phone, check that it reaches the right inbox and make a small content change yourself. Compare the result with our <a href="/services/website-development">website development scope</a> and <a href="/pricing">pricing options</a>.</p>`,
      },
    ],
  },
  {
    slug: "local-seo-checklist",
    title: "Local SEO checklist: 12 things that help you show up on Google Maps",
    photo: { id: "1604357209793-fca5dca89f97", alt: "A map on a phone showing the route to a pinned location", focusY: 0.635 },
    category: "SEO",
    topics: ["Marketing", "Analytics", "Google Maps"],
    read: "4 min read",
    date: "Updated Dec 2026 · for 2027",
    author: "SEO Team",
    excerpt:
      "Start with an accurate business profile, real customer reviews and a useful local page. Then check whether people who find you actually call or visit.",
    sections: [
      {
        question: "Why do I appear for my name but not for “near me” searches?",
        answer: `
      <p>A search for your name already tells Google which business the person has in mind. A search for “dentist near me” asks for a choice of local providers. Relevance, distance and how well known a business is can all affect that choice. Two people in different parts of Lucknow can see different results for the same phrase.</p>
      <p>You can improve how clearly you describe your work and make it easier for customers to recognise you. You cannot move the searcher closer or guarantee a particular position. Start by checking the public listing from a customer’s phone and noting any inaccurate details before making changes.</p>`,
      },
      {
        question: "Which eight Google Business Profile checks come first?",
        answer: `
      <ol>
        <li><strong>Ownership:</strong> find your existing listing and complete the verification steps offered to you. Use a business-controlled account rather than leaving access with one contractor.</li>
        <li><strong>Business name:</strong> match the name customers see on your sign or invoices. Remove promotional phrases and lists of localities.</li>
        <li><strong>Category:</strong> choose the most specific category for the main business. Add secondary categories only for services you genuinely provide.</li>
        <li><strong>Location:</strong> check the map pin at street level. If you only visit customers, describe the service area accurately rather than directing them to a private address.</li>
        <li><strong>Opening hours:</strong> set normal hours and add holiday exceptions. Confirm that a customer arriving just before closing can still be served.</li>
        <li><strong>Contact details:</strong> call the number and follow the website or booking link. A branch listing should lead to that branch, not to a generic directory.</li>
        <li><strong>Services:</strong> use the phrases customers use on the phone. For example, distinguish split AC installation from routine servicing. Explain what the visit includes.</li>
        <li><strong>Photos:</strong> show the approach, entrance and actual work. Replace outdated images after a move and get permission before publishing identifiable customers.</li>
      </ol>`,
      },
      {
        question: "What are the other four checks on my website?",
        answer: `
      <ol start="9">
        <li><strong>Local information:</strong> put your business name, working phone number, hours and genuine service area on a page people can reach from the main menu.</li>
        <li><strong>Service pages:</strong> describe the job, areas covered, travel limits and examples. A page about AC repair in Gomti Nagar should mention real coverage and booking details, not just swap the town name in copied text.</li>
        <li><strong>Consistent listings:</strong> check important local directories for old phone numbers. If you use LocalBusiness structured data, keep it consistent with what visitors can read.</li>
        <li><strong>Mobile contact:</strong> open the linked page on mobile data. Test calls, directions and forms. A page that ranks but gives directions to your previous shop loses the customer.</li>
      </ol>
      <p>If all your branches provide the same service, start with a location directory. Give each branch a separate page only when you can provide useful differences such as hours, staff or directions.</p>`,
      },
      {
        question: "How do I ask for reviews and handle a bad one?",
        answer: `
      <p>Use the same invitation after each completed job, regardless of whether the customer seemed pleased. Offer a direct review link on the receipt or send it through an agreed contact channel. Don’t offer discounts for praise or tell people which words to use.</p>
      <blockquote>“Thank you for visiting our workshop today. Would you share an honest review of the booking and repair? It helps us improve and lets other customers know what to expect.”</blockquote>
      <p>If the review describes a long wait, acknowledge it, explain the next step and offer a private way to resolve it. Never publish an order number, patient history or private conversation in a reply. If several customers mention the same delay, fix the booking process before asking for more reviews.</p>`,
      },
      {
        question: "How will I know whether Maps is bringing customers?",
        answer: `
      <p>Keep a monthly record of website visits from the profile, call attempts, direction requests, genuine enquiries and bookings. Use a tagged website link to identify profile visits in analytics. At the counter, ask new customers how they found you. A directions request alone does not prove that someone visited.</p>
      <p>Suppose 20 calls produce 12 relevant enquiries and six appointments. Half of the relevant enquiries became appointments. If next month brings 40 calls but still only six bookings, check missed calls and wrong-service requests before spending more on visibility.</p>
      <p>Compare similar periods, record holidays and note the dates of profile changes. For more detail, see <a href="https://support.google.com/business/answer/7091?hl=en">Google’s local ranking guidance</a> or review our <a href="/services/seo">SEO service</a>.</p>`,
      },
    ],
  },
  {
    slug: "whatsapp-marketing-rules-india",
    title: "WhatsApp marketing rules: opt-in, templates and what gets numbers banned",
    photo: { id: "1611746869696-d09bce200020", alt: "WhatsApp among the messaging apps on a smartphone" },
    category: "WhatsApp",
    topics: ["Marketing", "Lead Generation"],
    read: "4 min read",
    date: "Updated Dec 2026 · for 2027",
    author: "Messaging Team",
    excerpt:
      "Ask before sending promotions, keep a record of permission and make it easy to stop. See how consent and message templates work in real conversations.",
    sections: [
      {
        question: "Can I send offers to everyone who has bought from me?",
        answer: `
      <p><strong>No. Having a phone number is different from having permission to market to it.</strong> A customer who leaves a number for a delivery expects an update about that delivery. A person who asks for a course fee expects a reply about that course. Neither action, on its own, tells you they want a weekly promotion.</p>
      <p>Keep service conversations separate from promotional lists. Before adding an enquiry to a campaign, check what the person agreed to receive, which business they agreed to hear from and whether they have since opted out. If a spreadsheet cannot answer those questions, leave those rows out of the campaign.</p>`,
      },
      {
        question: "What does a clear opt-in look like?",
        answer: `
      <p>Put a separate, unticked option beside the enquiry form or offer a sign-up link at the counter. Name your business, describe the messages and say how someone can leave. Make it possible to complete the purchase without joining a marketing list.</p>
      <blockquote>Example: “Yes, I’d like River Road Books to send me up to two WhatsApp messages each month about new books and store events. I can reply STOP at any time.”</blockquote>
      <p>Save the date, contact, sign-up source and the version of the wording they accepted. A QR code can open a sign-up conversation, but a scan alone is not proof of agreement. Ask for a clear confirmation, store it with the contact and restrict access to the team that needs it.</p>`,
      },
      {
        question: "How does the 24-hour reply window work?",
        answer: `
      <p>On the WhatsApp Business Platform, use the customer’s most recent incoming message as the starting point for the 24-hour service window. Within that window you can answer their query in your own words. Outside it, use an approved template appropriate to the purpose of the follow-up. This is a Platform workflow, not a timer for every manual chat in the Business app.</p>
      <p><strong>Example:</strong> a student asks about class timings at 10 am on Monday. You reply at 2 pm. If the student sends nothing else, count from Monday at 10 am, not from your reply. If they ask a second question at 5 pm, use 5 pm as the new starting point. An open conversation is not blanket consent to future offers.</p>
      <p>Before scheduling a campaign, check the <a href="https://business.whatsapp.com/policy">WhatsApp Business Messaging Policy</a> and the rules shown in your account. Template availability and restrictions can change.</p>`,
      },
      {
        question: "How do I write a useful template?",
        answer: `
      <p>Give each message one job. Identify the sender, remind the recipient why they are hearing from you and make the next action clear. For an appointment, include the date, time and how to reschedule. Keep a sales offer separate so the customer gets the type of message they expected.</p>
      <blockquote>Example reminder: “Hi Anu, this is River Road Cycles. Your service is booked for Saturday at 11 am. Reply CHANGE if you need another time.”</blockquote>
      <p>This is sample copy, not an approved template. Test the actual version with a long name, a missing booking time and a reschedule request. If required information is missing, stop the send and route it to a person. Template approval never replaces permission from the customer.</p>`,
      },
      {
        question: "How often should I message, and what if someone says STOP?",
        answer: `
      <p>There is no universally safe number of broadcasts. Start within the frequency you promised and send only when the message is relevant to that group. If ten different staff members can send campaigns, keep one calendar so they do not all contact the same people on the same day.</p>
      <p>Handle “STOP”, “please remove me” and equivalent requests just as promptly. Mark the contact as opted out, remove them from scheduled promotions and update connected lists. Import a previous contact file in a test environment to confirm it cannot silently add them back. Compare opt-outs and genuine replies after each campaign, not just delivery counts.</p>`,
      },
      {
        question: "What puts a number at risk, and do I need the API?",
        answer: `
      <p>Purchased lists, unsolicited bulk sends, misleading offers and ignored opt-outs can lead to complaints and restrictions. Avoid unofficial bulk senders. If complaints rise, pause the campaign, trace the source of the contacts and check that the message matches their permission. If access is restricted, follow the official review process.</p>
      <p>For one person handling individual conversations, start with the Business app. Consider the official Platform when multiple staff need a shared inbox, reminders tied to bookings or integration with customer records. Assign one person to check consent, failed sends and replies before adding automation. See what’s included in our <a href="/services/whatsapp-marketing">WhatsApp marketing service</a>.</p>`,
      },
    ],
  },
  {
    slug: "meta-ads-lead-generation-guide",
    title: "Meta ads for lead generation: what actually lowers cost per lead",
    photo: { id: "1551288049-bebda4e38f71", alt: "Audience and conversion charts on a marketing analytics dashboard" },
    category: "Ads",
    topics: ["Marketing", "Analytics", "Lead Generation", "Landing Pages"],
    read: "5 min read",
    date: "Updated Dec 2026 · for 2027",
    author: "Performance Marketing Team",
    excerpt:
      "A cheaper form submission can hide a more expensive sale. Compare two campaigns, find where leads drop out and decide which ad deserves more budget.",
    sections: [
      {
        question: "What is a good cost per lead for my business?",
        answer: `
      <p>Work backwards from the amount you can spend to win a customer. Subtract the direct cost of delivering the service from the sale price, then reserve enough for overheads and profit. What remains is your maximum acquisition budget. Subtract any non-ad sales costs before deciding what is available for media.</p>
      <p>Suppose a repair earns ₹3,000 after materials and labour. You want to keep ₹2,000 for overheads and profit, leaving ₹1,000 for advertising if there are no other acquisition costs. If one in five enquiries becomes a paid job, your <strong>target cost per lead is ₹1,000 × 20% = ₹200</strong>.</p>
      <p>Use your own completed jobs to estimate that percentage. If you start counting every casual message as a lead, the close rate will fall and the target must change with it. There is no single rupee figure that works across industries.</p>`,
      },
      {
        question: "Can the cheaper ad actually cost me more?",
        answer: `
      <p>Yes. Divide ad spend by unique enquiries to get cost per lead. Then repeat the calculation using only people you can actually serve, and finally using paying customers. Define a qualified enquiry before comparing: for example, someone in your service area who wants an installation within a month.</p>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Example campaign comparison"><table>
        <thead><tr><th>Illustrative results</th><th>Campaign A</th><th>Campaign B</th></tr></thead>
        <tbody>
          <tr><td>Ad spend</td><td>₹6,000</td><td>₹6,000</td></tr>
          <tr><td>Enquiries</td><td>60</td><td>30</td></tr>
          <tr><td>Cost per lead</td><td>₹100</td><td>₹200</td></tr>
          <tr><td>Qualified enquiries</td><td>12</td><td>20</td></tr>
          <tr><td>Cost per qualified lead</td><td>₹500</td><td>₹300</td></tr>
          <tr><td>Paying customers</td><td>3</td><td>6</td></tr>
          <tr><td>Ad spend per customer</td><td>₹2,000</td><td>₹1,000</td></tr>
        </tbody>
      </table></div>
      <p>B costs twice as much per enquiry but wins twice as many customers for the same spend. If each job has similar margins, B is the better use of this budget. Check returns, cancellations and order values before drawing the same conclusion about your own ads.</p>`,
      },
      {
        question: "Should I change the ad, the offer or the audience first?",
        answer: `
      <p>Find the first step where people stop. Check that the campaign is delivering in the right locations and the enquiry link opens correctly on a phone. Then change one thing at a time.</p>
      <ul>
        <li><strong>People see the ad but rarely click:</strong> test an image of the finished job and a specific promise. “Book a kitchen measurement in Kanpur and get a written estimate” tells people more than “Contact us today”.</li>
        <li><strong>Plenty of clicks but few enquiries:</strong> match the headline and offer on the destination page. Remove unnecessary questions and test the submit button.</li>
        <li><strong>Many irrelevant enquiries:</strong> make the location, eligibility and price basis visible before the click. Ask for the service and locality on the form.</li>
      </ul>
      <p>Compare new prospects separately from people who have already visited the site. Someone returning to compare two suppliers may need a real case study more than another introduction.</p>`,
      },
      {
        question: "Which should I use: an instant form, landing page or WhatsApp?",
        answer: `
      <p>Use an <strong>instant form</strong> when a prospect can make an informed request with a few details. A workshop registration may only need contact information and a preferred session. Use a <strong>landing page</strong> if the buyer needs to compare packages, see a portfolio or understand exclusions before contacting you.</p>
      <p>Choose <strong>WhatsApp</strong> when a real conversation helps the buyer decide and someone can staff the inbox. A repair shop might ask for the appliance model and a photo before quoting. Compare confirmed bookings from each channel, not form fills against chat opens. Count a chat as a lead only when an actual enquiry arrives.</p>`,
      },
      {
        question: "What should my team do when a lead comes in?",
        answer: `
      <p>Assign each enquiry to one person. Record the source ad, arrival time, first human reply, requested service and next action. If the team is closed, confirm receipt and give a realistic callback time. Acknowledgement is helpful, but it is not the same as answering the question.</p>
      <blockquote>“Hi Meera, you asked about a site visit in Kanpur. We can come on Thursday morning or Friday afternoon. Which works for you?”</blockquote>
      <p>Review lost enquiries every week. Separate wrong-area contacts, missed calls, price objections and delayed decisions. Each suggests a different fix. A faster reply can improve sales per lead without changing the advertising cost per form submission.</p>`,
      },
      {
        question: "How much should I spend on a test, and when do I scale?",
        answer: `
      <p>Set a maximum loss you can afford and decide what evidence would justify another test. If your target is ₹200 per lead, ₹4,000 would buy 20 leads <em>if</em> the target holds. This is a planning example, not a forecast. Splitting that budget across ten variations would leave very little evidence for each one.</p>
      <p>Start with two comparable versions, keep the audience and follow-up process consistent and allow time for leads to become sales. If the results depend on a single order, collect more observations before declaring a winner. Increase spend in steps only while the cost per customer and the team’s response capacity stay within your limits. See our <a href="/services/lead-generation">lead generation process</a> for the full workflow.</p>`,
      },
    ],
  },
  {
    slug: "why-website-slow-on-mobile-data",
    title: "Why your website is slow on mobile data — and how to fix it",
    photo: { id: "1526498460520-4c246339dccb", alt: "Code displayed on a smartphone screen" },
    category: "Website",
    topics: ["Web Design", "Mobile Speed", "Ecommerce"],
    read: "4 min read",
    date: "Updated Dec 2026 · for 2027",
    author: "Web Development Team",
    excerpt:
      "A fast office connection can hide heavy images, delayed server responses and scripts that keep a phone busy. Here’s how to find the real bottleneck.",
    sections: [
      {
        question: "Why is my site fast on Wi-Fi but slow on a phone?",
        answer: `
      <p>Loading a page involves several different waits. The browser asks a server for the page, downloads files and then asks the phone to lay out and display the result. Mobile data can add a delay to each round trip. A less powerful phone can also take longer to process scripts, even after the download finishes.</p>
      <p>Your own browser may already have stored the fonts, scripts and images. A new visitor arriving from an ad does not have that advantage. Open the exact destination link in a fresh private window with Wi-Fi off. Watch for three moments: the first text, the main image and the first successful tap. A long gap between two of them points to different work.</p>`,
      },
      {
        question: "What should I measure before changing anything?",
        answer: `
      <p>Test the home page, your busiest service or product page, and the enquiry or checkout process. Run each a few times on the same phone and connection. Record the middle result rather than the best one. Compare it with the mobile report in <a href="https://pagespeed.web.dev/">PageSpeed Insights</a>.</p>
      <ul>
        <li><strong>Largest Contentful Paint (LCP):</strong> when the largest visible image or block of text appears. If it is late, identify the actual element before compressing every image.</li>
        <li><strong>Interaction to Next Paint (INP):</strong> how quickly the page shows a visual response to interactions. Try the menu, a filter and the enquiry button.</li>
        <li><strong>Cumulative Layout Shift (CLS):</strong> how much content moves unexpectedly. Look for a banner or image pushing a button away as you try to tap it.</li>
      </ul>
      <p>Real-visitor data, when available, reflects a range of devices and connections. A lab run gives you a repeatable way to investigate one page. Use both, and check <a href="https://web.dev/articles/vitals">the Web Vitals guidance</a> for how to interpret the measures.</p>`,
      },
      {
        question: "Which seven issues should my developer check?",
        answer: `
      <ol>
        <li><strong>Oversized images:</strong> supply several widths so a phone does not download the desktop original. Reserve the image’s height and width.</li>
        <li><strong>Unused plugins:</strong> list what each one does. Remove duplicates on a test copy first, then check forms and checkout.</li>
        <li><strong>Blocking code:</strong> load the styles needed for the first screen early. Defer scripts for features farther down the page.</li>
        <li><strong>Fonts:</strong> keep the weights you use, load the most important font first and let the browser show fallback text while it downloads.</li>
        <li><strong>Slow server response:</strong> if even the first text takes a long time to arrive, check redirects, page generation and database work before buying a larger server.</li>
        <li><strong>Repeated downloads:</strong> cache versioned images and scripts. A content delivery network can serve those files closer to visitors. Keep personal pages and shopping baskets out of shared caches.</li>
        <li><strong>Embedded tools:</strong> replace a map or video with a preview that loads the full experience on tap. Check whether several tag managers are loading the same analytics tool.</li>
      </ol>`,
      },
      {
        question: "How can I shrink images without ruining product photos?",
        answer: `
      <p>Keep the high-resolution master. Export smaller versions for the phone, tablet and desktop layout using a modern format such as WebP. Compare them at their actual display size. For a product page, inspect fabric texture, small print and colour boundaries before approving the compression.</p>
      <p>For example, replacing a 3 MB photo with a 240 KB version removes roughly 92% of the transfer for that image. It does not make the whole page 92% faster. Load the main image promptly, delay the gallery below the first screen and fetch the high-resolution version when someone chooses to zoom.</p>`,
      },
      {
        question: "How do I check that the fix helped customers?",
        answer: `
      <p>Repeat the original tests with the same phone, pages and connection. Compare the first visit with a repeat visit. If the page looks ready sooner but the menu still ignores taps, the remaining problem may be script processing rather than file size.</p>
      <p>Place a test order or send a real test enquiry. Confirm it reaches the right system once, the confirmation appears and the visit is counted correctly. Then compare completed enquiries per mobile visit over similar periods. A higher speed score is not a win if a removed script also stopped orders from reaching you.</p>`,
      },
    ],
  },
  {
    slug: "landing-page-vs-website",
    title: "Landing page vs full website: which one do you need first?",
    photo: { id: "1559028012-481c04fa702d", alt: "Two web page designs shown side by side on a desktop monitor" },
    category: "Strategy",
    topics: ["Web Design", "Pricing", "Marketing", "SEO", "Landing Pages", "Lead Generation"],
    read: "4 min read",
    date: "Updated Dec 2026 · for 2027",
    author: "Strategy Team",
    excerpt:
      "Start with a landing page if you have one offer and one action in mind. Choose a website when customers need to compare services before they call.",
    sections: [
      {
        question: "What is the difference between a landing page and a website?",
        answer: `
      <p>A landing page is built around <strong>one specific decision</strong>. Someone clicks an ad for a weekend maths workshop and lands on a page with the dates, fee, teacher and a registration button. They can decide whether to attend without working out which course the ad meant.</p>
      <p>A website helps people who arrive with different questions. A parent searching for a coaching institute may want to compare subjects, look at the teaching team, check the location and ask about different batches. Separate pages make that easier. A landing page can live on the same domain as the website, so these choices are not mutually exclusive.</p>`,
      },
      {
        question: "When is one page enough, and what should it contain?",
        answer: `
      <p>Use a single page when you know who will arrive, how they will get there and what they should do next. That suits a paid campaign, a seasonal service or an early test of demand. If the visitor has to choose between several unrelated offers, the page is doing too many jobs.</p>
      <p>For a home-cleaning campaign in Lucknow, build the page in the order a customer would ask questions:</p>
      <ol>
        <li><strong>Can you help me?</strong> State the cleaning package and the areas you cover, using the same terms as the ad.</li>
        <li><strong>What do I get?</strong> List rooms, exclusions, duration and how the price changes with home size.</li>
        <li><strong>Can I trust you?</strong> Show a real job with permission and explain who will arrive.</li>
        <li><strong>What happens next?</strong> Ask for a locality, home size and callback number. Confirm when the customer can expect a quote.</li>
      </ol>
      <p>Repeat the same booking action after the details. Keep contact information and the privacy notice accessible without adding a different sales pitch.</p>`,
      },
      {
        question: "When is a full website worth building first?",
        answer: `
      <p>Choose a website when customers arrive at different stages of a decision. A solar installer, for instance, may serve homes and factories. Those buyers want different project examples, roof requirements and estimates. Sending both to one long sales page makes each sort through information meant for the other.</p>
      <p>Start with a home page, one useful page for each distinct service, an about or project page, and a contact page. If organic search is part of your plan, give each page a clear question to answer. A single page can appear in search, but it is harder to cover several different searches well without losing focus.</p>`,
      },
      {
        question: "How should I compare the costs?",
        answer: `
      <p>For a planning exercise, allow ₹5,000–₹15,000 for one campaign page or ₹15,000–₹30,000 for a small business site with several layouts. These are examples, not quotations. Compare like-for-like writing, photography, hosting, tracking and support. Keep the cost of buying ads separate.</p>
      <blockquote>If one page costs ₹10,000 and each completed booking contributes ₹2,000 after fulfilment, five extra bookings cover the build. Add ₹6,000 in campaign spend and you need eight bookings to cover both.</blockquote>
      <p>If a full site would cost ₹24,000 in the same example, it needs another seven bookings to cover the ₹14,000 difference. Consider how many services it will support and whether you would otherwise pay to rebuild the original page. Our <a href="/blog/website-cost-india-2025">website cost guide</a> includes recurring expenses.</p>`,
      },
      {
        question: "Can I start small and keep the work when I expand?",
        answer: `
      <p>Yes. Use a domain your business controls, agree on a reusable design and put the offer at a descriptive address such as <code>/workshops/maths</code>. Keep the booking form, confirmation message and analytics in your own accounts. Before paying, ask whether the page can stay live when you add the main website.</p>
      <p>When you expand, build the main pages around it. Link to the workshop from your course directory, but keep the campaign focused on registrations. If a page must move, redirect the old address and update ads and printed QR destinations where possible. Test the full path again from a phone.</p>`,
      },
      {
        question: "How will I know it is time to add another page?",
        answer: `
      <p>Look at the questions that arrive with each enquiry. If most people are confused about fees, improve the fee explanation on the existing page. If a second audience consistently asks about a different service, give that audience a dedicated page with its own proof and next step.</p>
      <p>Track visits, genuine enquiries and completed bookings by source. A page with 500 visits, 25 enquiries and five bookings converts 5% of visits into enquiries and 1% into bookings. If enquiries are plentiful but bookings are scarce, review response times and suitability before buying another page. If you’re still choosing a starting point, try the <a href="/services#finder">service finder</a>.</p>`,
      },
    ],
  },
];

export const getPost = (slug?: string) => POSTS.find((p) => p.slug === slug);