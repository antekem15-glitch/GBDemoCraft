import Link from 'next/link';
import { COMPANY } from '@/data/siteData';

export const metadata = {
  title: 'Page Not Found (404)',
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="border-2 border-[#1E293B] bg-white p-8">
        <p className="spec-code text-xs font-extrabold text-[#C2410C]">
          HTTP 404 · PAGE NOT FOUND
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B]">
          We could not locate that heating or BUS grant page.
        </h1>
        <p className="mt-3 text-base text-[#334155]">
          The address may have moved or been entered incorrectly. Use the links below to run a UK postcode check, review our in-house engineers, or telephone our 24/7 Cheltenham breakdown desk.
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-5 text-sm font-extrabold text-white hover:border-[#9A3412] hover:bg-[#9A3412]"
          >
            Return to Home &amp; Postcode Check
          </Link>
          <a
            href={COMPANY.phoneEmergencyHref}
            className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-5 text-sm font-extrabold text-white tabular-nums hover:bg-slate-900"
          >
            24/7 Breakdown: {COMPANY.phoneEmergency}
          </a>
          <Link
            href="/team"
            className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#1E293B] bg-white px-5 text-sm font-extrabold text-[#1E293B] hover:bg-slate-100"
          >
            Meet the Engineering Team
          </Link>
        </div>
      </div>
    </section>
  );
}
