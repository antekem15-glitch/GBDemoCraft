'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SERVICE_COUNTIES } from '@/data/siteData';

/**
 * Local SVG schematic map of our 5 England service counties (GL, OX, CV, WR, SN).
 * Zero external map requests; keyboard-operable via tablist.
 */
export default function EnglandServiceMap() {
  const [selectedId, setSelectedId] = useState('gloucestershire');
  const active =
    SERVICE_COUNTIES.find((c) => c.id === selectedId) || SERVICE_COUNTIES[0];

  const countyShapes = [
    {
      id: 'worcestershire',
      label: 'WR · Worcs',
      points: '70,28 168,28 164,116 74,122',
      cx: 120,
      cy: 76,
    },
    {
      id: 'warwickshire',
      label: 'CV · Warks',
      points: '168,28 282,32 276,122 164,116',
      cx: 222,
      cy: 76,
    },
    {
      id: 'gloucestershire',
      label: 'GL · Glos',
      points: '52,124 190,118 194,218 66,226',
      cx: 124,
      cy: 168,
    },
    {
      id: 'oxfordshire',
      label: 'OX · Oxon',
      points: '190,118 308,124 302,226 194,218',
      cx: 248,
      cy: 174,
    },
    {
      id: 'wiltshire',
      label: 'SN · Wilts',
      points: '108,224 254,222 248,312 114,312',
      cx: 180,
      cy: 270,
    },
  ];

  return (
    <section aria-labelledby="england-area-heading" className="border-t-2 border-[#1E293B] pt-10">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="spec-code text-xs font-extrabold text-[#047857]">
            CHELTENHAM GL51 DEPOT DISPATCH · 5-COUNTY COVERAGE
          </p>
          <h2 id="england-area-heading" className="mt-1 text-2xl font-black text-[#1E293B] sm:text-3xl">
            Where Our In-House Engineers Install &amp; Respond 24/7
          </h2>
        </div>
        <p className="text-sm font-medium text-[#334155]">
          Select an English county to check local survey lead times and towns covered [DEMO].
        </p>
      </div>

      {/* County Tablist */}
      <div
        role="tablist"
        aria-label="Covered English counties"
        className="mt-6 flex flex-wrap gap-3"
      >
        {SERVICE_COUNTIES.map((county) => {
          const isSelected = county.id === selectedId;
          return (
            <button
              key={county.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="uk-county-panel"
              onClick={() => setSelectedId(county.id)}
              className={`min-h-[48px] border-2 px-4 text-sm font-extrabold transition-colors ${
                isSelected
                  ? 'border-[#1E293B] bg-[#1E293B] text-white'
                  : 'border-slate-300 bg-white text-[#1E293B] hover:border-[#1E293B]'
              }`}
            >
              {county.name} ({county.prefixes.join('/')})
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Schematic SVG */}
        <div className="border-2 border-[#1E293B] bg-white p-4 lg:col-span-5">
          <svg
            viewBox="0 0 360 340"
            width="360"
            height="340"
            role="img"
            aria-label="Schematic coverage map of Worcestershire, Warwickshire, Gloucestershire, Oxfordshire, and Wiltshire"
            className="mx-auto h-auto w-full max-w-sm"
          >
            <rect x="0" y="0" width="360" height="340" fill="#F8FAFC" />

            {countyShapes.map((shape) => {
              const isSelected = shape.id === selectedId;
              return (
                <g
                  key={shape.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${shape.label}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(shape.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(shape.id);
                    }
                  }}
                  className="cursor-pointer select-none focus-visible:outline-[3px] focus-visible:outline-[#C2410C]"
                >
                  <polygon
                    points={shape.points}
                    fill={isSelected ? '#047857' : '#E2E8F0'}
                    stroke="#1E293B"
                    strokeWidth="2.5"
                  />
                  <text
                    x={shape.cx}
                    y={shape.cy}
                    textAnchor="middle"
                    fill={isSelected ? '#FFFFFF' : '#1E293B'}
                    fontSize="12"
                    fontWeight="800"
                    pointerEvents="none"
                  >
                    {shape.label}
                  </text>
                </g>
              );
            })}

            {/* Cheltenham Depot Marker */}
            <circle cx="136" cy="144" r="6" fill="#C2410C" stroke="#FFFFFF" strokeWidth="2" pointerEvents="none" />
            <text x="148" y="148" fill="#1E293B" fontSize="9.5" fontWeight="900" pointerEvents="none" className="select-none">
              GL51 DEPOT
            </text>
          </svg>
        </div>

        {/* County Dispatch Ledger */}
        <div
          id="uk-county-panel"
          role="tabpanel"
          className="flex flex-col justify-between border-2 border-[#1E293B] bg-white p-6 lg:col-span-7"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#1E293B] pb-4">
              <h3 className="text-2xl font-black text-[#1E293B]">{active.name}</h3>
              <span className="spec-code bg-[#047857] px-3 py-1 text-xs font-extrabold text-white">
                {active.completedDemo}
              </span>
            </div>

            <dl className="mt-4 divide-y divide-slate-200 tabular-nums">
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                <dt className="text-xs font-extrabold text-[#334155] uppercase">Survey Lead Time</dt>
                <dd className="text-sm font-extrabold text-[#1E293B] sm:col-span-2">
                  {active.surveyLeadTime}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                <dt className="text-xs font-extrabold text-[#334155] uppercase">24/7 Breakdown Target</dt>
                <dd className="text-sm font-extrabold text-[#C2410C] sm:col-span-2">
                  {active.emergencyResponse}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                <dt className="text-xs font-extrabold text-[#334155] uppercase">Dispatch Corridor</dt>
                <dd className="text-sm font-semibold text-[#1E293B] sm:col-span-2">
                  {active.hubDistance}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                <dt className="text-xs font-extrabold text-[#334155] uppercase">Towns &amp; Villages</dt>
                <dd className="text-sm font-semibold text-[#1E293B] sm:col-span-2">
                  {active.sampleTowns}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-5">
            <Link
              href="/contact#survey-form"
              className="inline-flex min-h-[52px] items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-5 text-sm font-extrabold text-white hover:border-[#9A3412] hover:bg-[#9A3412]"
            >
              Book Heat Loss Survey in {active.name}
            </Link>
            <span className="text-xs font-semibold text-[#334155]">
              Direct engineers, never subcontracted callout pools.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
