import React from 'react';
import Link from 'next/link';
import { COMPANY } from '@/data/siteData';

export default function ThankYouView({ submission, onReset }) {
  return (
    <section
      aria-labelledby="uk-thank-you-heading"
      className="border-2 border-[#047857] bg-white p-6 sm:p-8"
    >
      <div className="border-b-2 border-slate-200 pb-5">
        <span className="spec-code inline-block bg-[#047857] px-3 py-1 text-xs font-extrabold text-white">
          ENQUIRY LOGGED · REF {submission.referenceId}
        </span>
        <h2 id="uk-thank-you-heading" className="mt-3 text-2xl font-black text-[#1E293B]">
          Thank You, {submission.fullName}. Your Request Is Assigned.
        </h2>
        <p className="mt-2 text-sm text-[#334155]">
          {submission.mode === 'demo-fallback'
            ? 'Demo Pipeline Notice: Your submission passed full server-side UK postcode validation, origin checks, and queue triage in graceful demo mode (no external CRM connected yet).'
            : 'Your enquiry has been persisted to our secure queue and routed to our Cheltenham engineering team.'}
        </p>
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-4 border-b-2 border-slate-200 pb-5 sm:grid-cols-3 tabular-nums">
        <div>
          <dt className="text-xs font-bold text-[#334155] uppercase">Reference ID</dt>
          <dd className="mt-1 text-base font-extrabold text-[#1E293B]">
            {submission.referenceId}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-bold text-[#334155] uppercase">Engineering Queue</dt>
          <dd className="mt-1 text-base font-extrabold text-[#047857]">
            {submission.routingQueue}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-bold text-[#334155] uppercase">Response Target</dt>
          <dd className="mt-1 text-base font-extrabold text-[#1E293B]">
            {submission.responseSla}
          </dd>
        </div>
      </dl>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-base font-extrabold text-[#1E293B]">
            Next Engineering Steps
          </h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-[#334155]">
            <li>A Cheltenham heating engineer checks your postcode ({submission.postcode}) and existing EPC register entry.</li>
            <li>We telephone you within 2 working hours [DEMO SLA] to agree a fixed MCS Heat Loss Survey slot.</li>
            <li>After measuring rooms and radiators, we issue a fixed-price quote deducting the £7,500 Ofgem BUS grant upfront.</li>
          </ol>
        </div>

        <div className="border-l-2 border-[#1E293B] pl-5">
          <h3 className="text-base font-extrabold text-[#1E293B]">
            Pre-Survey Homeowner Checklist
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#334155]">
            <li>Keep your most recent EPC or electricity bill handy (MPAN helps DNO G98/G99 checks).</li>
            <li>Ensure quick access to your main electrical consumer unit and cut-out fuse (60A / 80A / 100A).</li>
            <li>Clear access to your airing cupboard, loft hatch, and preferred outdoor unit location.</li>
            <li>List any rooms that currently feel under-heated during cold snaps.</li>
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 border-t-2 border-slate-200 pt-5">
        <a
          href={COMPANY.phoneEmergencyHref}
          className="inline-flex min-h-[52px] items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-5 text-sm font-extrabold text-white tabular-nums hover:bg-slate-900"
        >
          24/7 Urgent Line: {COMPANY.phoneEmergency}
        </a>
        <Link
          href="/projects"
          className="inline-flex min-h-[52px] items-center justify-center border-2 border-[#1E293B] bg-white px-5 text-sm font-extrabold text-[#1E293B] hover:bg-slate-100"
        >
          Inspect England Case Studies
        </Link>
        {onReset ? (
          <button
            type="button"
            onClick={onReset}
            className="min-h-[52px] border-2 border-slate-300 bg-white px-4 text-sm font-bold text-[#334155] hover:border-[#1E293B] hover:text-[#1E293B]"
          >
            Submit Another Enquiry
          </button>
        ) : null}
      </div>
    </section>
  );
}
