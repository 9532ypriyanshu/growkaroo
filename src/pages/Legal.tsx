import { PageHero } from "../components/Bits";
import { Reveal } from "../components/Reveal";
import { EMAIL, PHONE_DISPLAY } from "../lib/format";

const PAGES = {
  privacy: {
    title: "Privacy Policy",
    body: `
      <p><strong>Last updated:</strong> 2025</p>
      <h2>1. Information we collect</h2>
      <p>When you contact us, we collect the details you choose to share — typically your name, phone number, email address, business name, city and project details. Our website does not require account creation.</p>
      <h2>2. How we use your information</h2>
      <ul><li>To respond to your enquiry and provide a quotation</li><li>To deliver the services you have engaged us for</li><li>To send project updates, reports and invoices</li><li>To improve our website and services</li></ul>
      <h2>3. Cookies</h2>
      <p>This website uses only essential cookies to remember preferences. We do not set third-party advertising cookies on this site.</p>
      <h2>4. Third-party services</h2>
      <p>We use WhatsApp (Meta), Google Workspace and email providers to communicate. When you click a WhatsApp link, you are redirected to WhatsApp and its privacy policy applies.</p>
      <h2>5. Data sharing</h2>
      <p>We never sell or rent your contact details. We share information only with platforms necessary to deliver your project (for example, your website hosting provider) and only with your approval.</p>
      <h2>6. Data retention</h2>
      <p>Enquiry data is retained for up to 24 months. Client project data is retained for the duration of the engagement plus 12 months for support and accounting purposes.</p>
      <h2>7. Your rights</h2>
      <p>You can request access to, correction of, or deletion of your personal data at any time by emailing ${EMAIL}.</p>
      <h2>8. Contact</h2>
      <p>Questions about this policy: ${EMAIL} · ${PHONE_DISPLAY}</p>`,
  },
  terms: {
    title: "Terms of Service & Refund Policy",
    body: `
      <p><strong>Last updated:</strong> 2025</p>
      <h2>1. Scope of work</h2>
      <p>Every project begins with a written proposal or agreement specifying deliverables, timeline, pricing and revision limits. Work outside that scope is quoted separately and requires your approval.</p>
      <h2>2. Payment terms</h2>
      <ul><li>One-time projects: 50% advance, balance before launch or final delivery</li><li>Monthly retainers: billed on the 1st of each month</li><li>Advertising spend is paid directly by you to the platform</li><li>GST is charged as applicable</li></ul>
      <h2>3. Timelines</h2>
      <p>Timelines depend on timely content, approvals and feedback from you. Delays in providing these shift the delivery date accordingly.</p>
      <h2>4. Revisions</h2>
      <p>Each package includes a stated number of revision rounds. Additional revisions are charged at our standard hourly or per-item rates.</p>
      <h2>5. Ownership</h2>
      <p>On full payment, you own the website code, design files, content and ad accounts created for you. We retain the right to show the work in our portfolio unless you request otherwise. Third-party tools, fonts, plugins and stock images remain subject to their own licences.</p>
      <h2>6. No performance guarantees</h2>
      <p>We do not guarantee search rankings, lead volumes, sales or revenue. Digital marketing outcomes depend on market conditions, budget, competition, your offer and your follow-up process.</p>
      <h2>7. Cancellation</h2>
      <p>Monthly services can be cancelled with 30 days' written notice. One-time projects cancelled after work has started are billed for work completed to date.</p>
      <h2>8. Refund policy</h2>
      <ul><li>Advance payments are refundable only if work has not started</li><li>Once design, development, content or campaign work has begun, the advance covers work already performed and is non-refundable</li><li>Monthly retainers are non-refundable for the current billing period</li><li>If we are unable to deliver the agreed scope, we will refund the portion of fees for undelivered work</li></ul>
      <h2>9. Confidentiality</h2>
      <p>We treat your business information, pricing and data as confidential and do not share it with third parties without consent.</p>
      <h2>10. Contact</h2>
      <p>Questions about these terms: ${EMAIL} · ${PHONE_DISPLAY}</p>`,
  },
};

export default function Legal({ type }: { type: "privacy" | "terms" }) {
  const p = PAGES[type] ?? PAGES.privacy;
  return (
    <>
      <PageHero eyebrow="Legal" title={<>{p.title}</>} />
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <div className="prose-gk" dangerouslySetInnerHTML={{ __html: p.body }} />
        </Reveal>
      </section>
    </>
  );
}