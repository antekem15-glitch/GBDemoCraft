import Link from 'next/link';
import { COMPANY } from '@/data/siteData';

export const metadata = {
  title: 'Company Information & Statutory Terms (England & Wales)',
  description:
    'Statutory corporate disclosures under the Companies Act 2006, Consumer Rights Act 2015, and Consumer Contracts Regulations 2013 for England and Wales [DEMO].',
};

export default function CompanyInformationPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-2 border-[#1E293B] bg-white p-6 sm:p-10">
        <p className="spec-code text-xs font-extrabold text-[#047857]">
          ENGLAND &amp; WALES · COMPANIES ACT 2006 STATUTORY DISCLOSURES
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B]">
          Company Information &amp; Terms Summary
        </h1>

        <div className="mt-6 border-2 border-[#C2410C] bg-orange-50 p-4 text-sm font-bold text-[#9A3412]">
          DEMO DISCLOSURE: {COMPANY.name} is a fictional demonstration entity. Replace all [DEMO] Companies House numbers, VAT identifiers, addresses, and trade registrations with verified corporate records before live launch.
        </div>

        <dl className="mt-8 divide-y-2 divide-slate-200 border-y-2 border-slate-200 text-sm tabular-nums">
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-extrabold text-[#1E293B]">Registered Company Name</dt>
            <dd className="text-[#334155] sm:col-span-2">{COMPANY.name}</dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-extrabold text-[#1E293B]">Company Number (Companies House)</dt>
            <dd className="text-[#334155] sm:col-span-2">{COMPANY.companyNumber}</dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-extrabold text-[#1E293B]">Registered Office Address</dt>
            <dd className="text-[#334155] sm:col-span-2">{COMPANY.registeredOffice}</dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-extrabold text-[#1E293B]">UK VAT Registration Number</dt>
            <dd className="text-[#334155] sm:col-span-2">{COMPANY.vatNumber}</dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-extrabold text-[#1E293B]">Contact Email &amp; Telephone</dt>
            <dd className="space-y-1 text-[#334155] sm:col-span-2">
              <p>
                Surveys Desk:{' '}
                <a href={COMPANY.phoneGeneralHref} className="font-bold text-[#047857] underline">
                  {COMPANY.phoneGeneral}
                </a>
              </p>
              <p>
                24/7 Emergency:{' '}
                <a href={COMPANY.phoneEmergencyHref} className="font-bold text-[#C2410C] underline">
                  {COMPANY.phoneEmergency}
                </a>
              </p>
              <p>
                Email:{' '}
                <a href={`mailto:${COMPANY.emailGeneral}`} className="font-bold text-[#047857] underline">
                  {COMPANY.emailGeneral}
                </a>
              </p>
            </dd>
          </div>
        </dl>

        <section className="mt-8 space-y-4 text-sm leading-relaxed text-[#334155]">
          <h2 className="text-xl font-black text-[#1E293B]">
            Domestic Consumer Rights (England &amp; Wales)
          </h2>
          <p>
            All domestic installation and servicing agreements are governed by the <strong>Consumer Rights Act 2015</strong> and the <strong>Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013</strong>.
          </p>
          <p>
            For off-premises or distance domestic contracts, consumers hold a statutory <strong>14-day cancellation period</strong> from contract formation (or delivery of goods where applicable), except where the consumer expressly requests urgent emergency breakdown repairs or immediate commencement of works in writing.
          </p>

          <h2 className="pt-4 text-xl font-black text-[#1E293B]">
            Commercial (B2B) Governing Law &amp; Jurisdiction
          </h2>
          <p>
            Any commercial, landlord, or business-to-business engineering agreement, and any dispute or claim arising out of or in connection with it, shall be governed by and construed in accordance with the <strong>law of England and Wales</strong>, and the courts of England and Wales shall have exclusive jurisdiction.
          </p>

          <h2 className="pt-4 text-xl font-black text-[#1E293B]">
            VAT &amp; Review Transparency
          </h2>
          <p>
            Domestic heat pump, solar PV, and battery packages quote 0% VAT under HMRC Energy-Saving Materials relief where eligible; standalone annual servicing and non-qualifying repairs quote inclusive of 20% UK VAT. Customer review snippets on this prototype are clearly marked [DEMO] and follow UK Digital Markets, Competition and Consumers Act 2024 transparency principles in production.
          </p>

          <div className="flex flex-wrap gap-4 pt-3">
            <Link href="/privacy" className="font-bold text-[#047857] underline underline-offset-4">
              Privacy &amp; Cookie Policy (UK GDPR &amp; PECR)
            </Link>
            <Link href="/accessibility" className="font-bold text-[#047857] underline underline-offset-4">
              Accessibility Statement (WCAG 2.2 AA)
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
