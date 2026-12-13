import { COMPANY } from '@/data/siteData';
import CookieSettingsTrigger from '@/components/CookieSettingsTrigger';

export const metadata = {
  title: 'Privacy & Cookie Policy (UK GDPR, DPA 2018 & PECR)',
  description:
    'Data protection and cookie notice under UK GDPR, the Data Protection Act 2018, and PECR (2003) with ICO supervisory details [DEMO].',
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-2 border-[#1E293B] bg-white p-6 sm:p-10">
        <p className="spec-code text-xs font-extrabold text-[#047857]">
          UK GDPR · DATA PROTECTION ACT 2018 · PECR (2003)
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B]">
          Privacy &amp; Cookie Policy
        </h1>
        <p className="mt-2 text-xs font-bold text-[#334155]">
          Last reviewed: December 2026 · England &amp; Wales Demonstration Compliance Notice
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#334155]">
          <section>
            <h2 className="text-lg font-black text-[#1E293B]">
              1. Data Controller
            </h2>
            <p className="mt-2">
              The data controller responsible for personal data collected on this website is <strong>{COMPANY.name}</strong> ({COMPANY.companyNumber}), {COMPANY.registeredOffice}. Data protection enquiries can be emailed to{' '}
              <a href={`mailto:${COMPANY.emailPrivacy}`} className="font-bold text-[#047857] underline">
                {COMPANY.emailPrivacy}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1E293B]">
              2. Purposes &amp; Lawful Bases (Art. 6 UK GDPR)
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong>Heat Loss Surveys, BUS Grant Quotes &amp; 24/7 Breakdowns:</strong> Processed under Art. 6(1)(b) UK GDPR (steps prior to entering into a contract) and Art. 6(1)(a) (explicit consent where requested) to review your UK postcode, check EPC records, and schedule an engineer.
              </li>
              <li>
                <strong>Optional Direct Marketing &amp; Seasonal Reminders (PECR Reg. 22):</strong> Sent only following separate, unchecked prior opt-in (or under the statutory PECR soft opt-in solely for existing customers regarding similar heating services with an immediate opt-out in every message).
              </li>
              <li>
                <strong>Security &amp; Abuse Prevention:</strong> Origin checks, honeypot filtering, and rate limiting are processed under Art. 6(1)(f) (legitimate interest in protecting website integrity).
              </li>
              <li>
                <strong>Analytics &amp; Marketing Cookies (PECR):</strong> Non-essential cookies remain blocked by default under Google Consent Mode v2 until you actively opt in.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1E293B]">
              3. Processors, Data Processing Agreements (Art. 28) &amp; International Transfers
            </h2>
            <p className="mt-2">
              In production, form submissions are stored in a UK/EEA-hosted durable database or queue (such as Supabase Postgres with Row Level Security or Upstash Redis) and transmitted via a transactional email provider bound by Art. 28 UK GDPR Data Processing Agreements. Any restricted transfer outside the UK relies strictly on UK Adequacy Regulations (including the UK Extension to the EU-US Data Privacy Framework) or the UK International Data Transfer Agreement (IDTA) / UK Addendum to SCCs.
            </p>
            <p className="mt-2">
              The Contact page depot map uses a 2-click privacy shield and sends zero requests to Google LLC until you click &ldquo;Load Interactive Google Map&rdquo;.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1E293B]">
              4. Retention Periods &amp; Erasure Workflow (Art. 17 UK GDPR)
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>Unconverted survey enquiries: deleted or anonymised after 12 months.</li>
              <li>Completed MCS / Ofgem BUS installations &amp; HMRC accounting files: retained for 6 years plus current financial year under UK statutory and warranty requirements.</li>
              <li>
                <strong>Erasure Requests:</strong> Email{' '}
                <a href={`mailto:${COMPANY.emailPrivacy}`} className="font-bold text-[#047857] underline">
                  {COMPANY.emailPrivacy}
                </a>{' '}
                with your reference ID or email address. Verified Art. 17 erasure requests are completed within one calendar month unless statutory retention applies.
              </li>
            </ul>
          </section>

          <section className="border-2 border-[#1E293B] bg-slate-50 p-5">
            <h2 className="text-lg font-black text-[#1E293B]">
              5. Staff Portraits, Installation Photos &amp; Quarterly Audit Governance
            </h2>
            <p className="mt-2">
              Identifiable employee portraits and customer site photographs are personal data under UK GDPR. Before replacing any PhotoSlot placeholder with a real photograph, documented written consent must be obtained from each identifiable individual.
            </p>
            <p className="mt-2">
              <strong>Quarterly Team-Page Audit Commitment:</strong> The site operator reviews the <code>/team</code> directory every calendar quarter against the active payroll register. When an engineer leaves the company or withdraws portrait consent, their photograph, profile text, and alt-text metadata are removed atomically in a single step.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1E293B]">
              6. Your Rights &amp; UK Supervisory Authority (ICO)
            </h2>
            <p className="mt-2">
              Under UK GDPR and the Data Protection Act 2018, you have the right to access, rectify, erase, restrict, or port your data, object to processing, and withdraw consent at any time without affecting prior lawful processing.
            </p>
            <p className="mt-2">
              You have the right to lodge a complaint with the UK supervisory authority: <strong>Information Commissioner&apos;s Office (ICO)</strong>, Wycliffe House, Water Lane, Wilmslow, Cheshire, SK9 5AF (www.ico.org.uk · Tel: 0303 123 1113).
            </p>
          </section>

          <section className="border-t-2 border-slate-200 pt-6">
            <h2 className="text-lg font-black text-[#1E293B]">
              7. Manage or Withdraw Cookie Consent
            </h2>
            <p className="mt-2 mb-4">
              Review or change your PECR analytics and marketing cookie preferences anytime:
            </p>
            <CookieSettingsTrigger />
          </section>
        </div>
      </div>
    </div>
  );
}
