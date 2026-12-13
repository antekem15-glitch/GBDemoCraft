'use client';

import React from 'react';
import { openCookiePreferences } from '@/lib/consentManager';

export default function CookieSettingsTrigger() {
  return (
    <button
      type="button"
      onClick={openCookiePreferences}
      className="inline-flex min-h-[48px] items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-5 text-sm font-extrabold text-white hover:bg-slate-900"
    >
      Open Cookie &amp; Consent Settings
    </button>
  );
}
