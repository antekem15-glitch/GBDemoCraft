'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SYSTEMS, COMPANY } from '@/data/siteData';

/**
 * British M&E Specification Sheet switcher:
 * Replaces generic copy-paste feature card grids with an interactive technical index
 * and flat specification readout (zero nested bordered boxes).
 */
export default function SystemsSpecSheet() {
  const [activeId, setActiveId] = useState(SYSTEMS[0].id);
  const active = SYSTEMS.find((s) => s.id === activeId) || SYSTEMS[0];

  return (
    <div className="border-2 border-[#1E293B] bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Vertical Spec Index */}
        <div
          role="tablist"
          aria-label="Heating and renewable engineering systems"
          className="divide-y-2 divide-[#1E293B] border-b-2 border-[#1E293B] lg:col-span-4 lg:border-r-2 lg:border-b-0"
        >
          {SYSTEMS.map((sys) => {
            const selected = sys.id === activeId;
            return (
              <button
                key={sys.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="system-spec-panel"
                onClick={() => setActiveId(sys.id)}
                className={`flex min-h-[76px] w-full flex-col justify-center px-5 py-4 text-left transition-colors ${
                  selected
                    ? 'bg-[#1E293B] text-white'
                    : 'bg-white text-[#1E293B] hover:bg-slate-100'
                }`}
              >
                <span
                  className={`spec-code text-xs font-bold ${
                    selected ? 'text-[#FDBA74]' : 'text-[#047857]'
                  }`}
                >
                  {sys.specCode}
                </span>
                <span className="mt-0.5 text-base font-extrabold">
                  {sys.shortLabel}
                </span>
                <span
                  className={`mt-0.5 text-xs font-medium tabular-nums ${
                    selected ? 'text-slate-200' : 'text-[#334155]'
                  }`}
                >
                  {sys.priceFromDemo}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Engineering Specification Readout */}
        <div
          id="system-spec-panel"
          role="tabpanel"
          className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8"
        >
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-slate-200 pb-4">
              <div>
                <span className="spec-code text-xs font-extrabold text-[#047857]">
                  {active.specCode} · ENGLAND &amp; WALES DOMESTIC SPECIFICATION
                </span>
                <h3 className="mt-1 text-2xl font-black text-[#1E293B]">
                  {active.title}
                </h3>
              </div>
              <p className="text-sm font-extrabold text-[#047857] tabular-nums">
                {active.priceFromDemo}
              </p>
            </div>

            <p className="mt-4 text-base leading-relaxed text-[#334155]">
              {active.summary}
            </p>

            {/* Flat 4-Cell Engineering Spec Strip */}
            <dl className="mt-6 grid grid-cols-2 divide-y border-y-2 border-[#1E293B] sm:grid-cols-4 sm:divide-x sm:divide-y-0 divide-slate-300 tabular-nums">
              {active.specs.map((spec) => (
                <div key={spec.label} className="px-3 py-3.5 first:pl-0">
                  <dt className="text-xs font-bold text-[#334155] uppercase">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 text-sm font-extrabold text-[#1E293B]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <h4 className="mt-6 text-xs font-extrabold tracking-wide text-[#1E293B] uppercase">
              Included Engineering Scope
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#1E293B]">
              {active.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="spec-code font-black text-[#047857]">
                    +
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 bg-slate-50 p-3.5 text-xs text-[#334155]">
              <strong className="text-[#1E293B]">Pricing Scope Example:</strong>{' '}
              {active.priceScopeDemo}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-5">
            <Link
              href={`/contact?service=${active.id}#survey-form`}
              className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-6 text-sm font-extrabold text-white hover:border-[#9A3412] hover:bg-[#9A3412]"
            >
              Book Survey for {active.shortLabel}
            </Link>
            {active.id === 'emergency-servicing' ? (
              <a
                href={COMPANY.phoneEmergencyHref}
                className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-5 text-sm font-extrabold text-white tabular-nums hover:bg-slate-900"
              >
                Call 24/7: {COMPANY.phoneEmergency}
              </a>
            ) : (
              <Link
                href={`/systems#${active.id}`}
                className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#1E293B] bg-white px-5 text-sm font-extrabold text-[#1E293B] hover:bg-slate-100"
              >
                Full Technical Sheet
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
