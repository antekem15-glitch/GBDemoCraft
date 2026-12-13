'use client';

import React, { useState } from 'react';
import { FAQS } from '@/data/siteData';

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y-2 divide-[#1E293B] border-y-2 border-[#1E293B] bg-white">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `uk-faq-panel-${idx}`;
        const btnId = `uk-faq-btn-${idx}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 pr-2 text-left text-base font-extrabold text-[#1E293B] hover:text-[#047857]"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="spec-code inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#1E293B] text-base font-black text-[#1E293B]"
                >
                  {isOpen ? '-' : '+'}
                </span>
              </button>
            </h3>
            {isOpen ? (
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className="bg-slate-50 px-4 py-4 text-sm leading-relaxed text-[#334155]"
              >
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
