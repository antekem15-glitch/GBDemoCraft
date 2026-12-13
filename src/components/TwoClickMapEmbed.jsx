'use client';

import React, { useState } from 'react';
import { COMPANY } from '@/data/siteData';

/**
 * 2-Click Privacy-Blocked Map Shield (UK PECR & UK GDPR).
 * No external request is issued to google.com until the visitor explicitly opts in.
 */
export default function TwoClickMapEmbed() {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <div className="border-2 border-[#1E293B] bg-white">
        <div className="flex items-center justify-between border-b-2 border-[#1E293B] bg-slate-50 px-4 py-2 text-xs font-bold text-[#1E293B]">
          <span>Google Maps Embed Active (External Third-Party Service)</span>
          <button
            type="button"
            onClick={() => setLoaded(false)}
            className="border border-[#1E293B] bg-white px-2.5 py-1 text-xs font-bold text-[#1E293B] hover:bg-slate-100"
          >
            Unload Map
          </button>
        </div>
        <div className="aspect-[16/10] w-full">
          <iframe
            title="Staverton Technology Park Cheltenham Demo Map"
            src="https://www.google.com/maps?q=Staverton+Technology+Park+Cheltenham+GL51&output=embed"
            width="800"
            height="500"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/10] w-full flex-col items-center justify-center border-2 border-dashed border-[#1E293B] bg-slate-100 p-6 text-center">
      <span className="spec-code bg-[#1E293B] px-2.5 py-1 text-xs font-extrabold text-white uppercase">
        2-Click Privacy Map Shield
      </span>
      <h3 className="mt-3 text-lg font-extrabold text-[#1E293B]">
        Cheltenham Main Depot &amp; Spares Counter [DEMO]
      </h3>
      <p className="mt-1.5 max-w-md text-xs text-[#334155]">
        {COMPANY.registeredOffice}. External map tiles from Google LLC are blocked until clicked to comply with UK PECR and UK GDPR.
      </p>
      <button
        type="button"
        onClick={() => setLoaded(true)}
        className="mt-4 inline-flex min-h-[48px] items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-5 text-sm font-extrabold text-white hover:bg-slate-900"
      >
        Load Interactive Google Map
      </button>
    </div>
  );
}
