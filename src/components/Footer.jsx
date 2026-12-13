'use client';

import React from 'react';
import Link from 'next/link';
import { COMPANY } from '@/data/siteData';
import { openCookiePreferences } from '@/lib/consentManager';

export default function Footer() {
  return (
    <footer className="border-t-2 border-[#1E293B] bg-[#1E293B] pb-24 text-slate-100 lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Statutory Companies Act 2006 Block */}
          <div className="md:col-span-5">
            <p className="text-lg font-extrabold text-white">{COMPANY.name}</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-200">
              {COMPANY.tagline}. All Companies House numbers, MCS references, figures, and staff profiles on this demonstration site are fictional [DEMO] entries.
            </p>
            <dl className="mt-5 space-y-1.5 text-xs text-slate-200 tabular-nums">
              <div>
                <dt className="inline font-bold text-white">Registered Office: </dt>
                <dd className="inline">{COMPANY.registeredOffice}</dd>
              </div>
              <div>
                <dt className="inline font-bold text-white">Company Number: </dt>
                <dd className="inline">{COMPANY.companyNumber}</dd>
              </div>
              <div>
                <dt className="inline font-bold text-white">UK VAT Registration: </dt>
                <dd className="inline">{COMPANY.vatNumber}</dd>
              </div>
              <div>
                <dt className="inline font-bold text-white">Operating Hours: </dt>
                <dd className="inline">{COMPANY.hours}</dd>
              </div>
            </dl>
          </div>

          {/* Engineering Routes */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-extrabold text-white">
              Engineering &amp; Grants
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/systems" className="font-semibold text-slate-100 underline-offset-4 hover:underline">
                  Heat Pump &amp; Solar Specs
                </Link>
              </li>
              <li>
                <Link href="/projects" className="font-semibold text-slate-100 underline-offset-4 hover:underline">
                  England Case Studies
                </Link>
              </li>
              <li>
                <Link href="/team" className="font-semibold text-slate-100 underline-offset-4 hover:underline">
                  In-House Engineers
                </Link>
              </li>
              <li>
                <Link href="/grants" className="font-semibold text-slate-100 underline-offset-4 hover:underline">
                  £7,500 BUS Grant &amp; 0% VAT
                </Link>
              </li>
              <li>
                <Link href="/contact" className="font-semibold text-slate-100 underline-offset-4 hover:underline">
                  Survey &amp; 24/7 Breakdown
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Support & England & Wales Legal Links */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-extrabold text-white">
              Direct Desk &amp; UK Legal
            </h2>
            <div className="mt-4 space-y-2.5 text-sm tabular-nums">
              <p>
                <span className="font-bold text-white">24/7 Breakdown Line: </span>
                <a
                  href={COMPANY.phoneEmergencyHref}
                  className="font-bold text-[#FDBA74] underline underline-offset-4 hover:text-white"
                >
                  {COMPANY.phoneEmergency}
                </a>
              </p>
              <p>
                <span className="font-bold text-white">Surveys &amp; BUS Desk: </span>
                <a
                  href={COMPANY.phoneGeneralHref}
                  className="font-semibold text-slate-100 underline underline-offset-4 hover:text-white"
                >
                  {COMPANY.phoneGeneral}
                </a>
              </p>
              <p>
                <span className="font-bold text-white">Email: </span>
                <a
                  href={`mailto:${COMPANY.emailGeneral}`}
                  className="font-semibold text-slate-100 underline underline-offset-4 hover:text-white"
                >
                  {COMPANY.emailGeneral}
                </a>
              </p>
            </div>

            <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-700 pt-4 text-xs font-semibold">
              <li>
                <Link
                  href="/company-information"
                  className="text-slate-100 underline underline-offset-4 hover:text-[#FDBA74]"
                >
                  Company Information
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-slate-100 underline underline-offset-4 hover:text-[#FDBA74]"
                >
                  Privacy &amp; Cookies
                </Link>
              </li>
              <li>
                <Link
                  href="/accessibility"
                  className="text-slate-100 underline underline-offset-4 hover:text-[#FDBA74]"
                >
                  Accessibility (WCAG 2.2 AA)
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCookiePreferences}
                  className="bg-transparent p-0 text-xs font-semibold text-slate-100 underline underline-offset-4 hover:text-[#FDBA74]"
                >
                  Cookie Settings
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-700 pt-5 text-xs text-slate-300">
          <p>
            © 2026 {COMPANY.name}. Governed by the laws of England and Wales (Companies Act 2006 · UK GDPR · Data Protection Act 2018 · PECR 2003 · Consumer Rights Act 2015). Demonstration prototype only.
          </p>
        </div>
      </div>
    </footer>
  );
}
