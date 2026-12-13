'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { formatUkPostcode, resolveCountyFromUkPostcode } from '@/data/siteData';
import { pushCroEvent } from '@/lib/consentManager';

const UK_POSTCODE_REGEX = /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i;

export default function PostcodeHeroCheck() {
  const router = useRouter();
  const [postcode, setPostcode] = useState('');
  const [fuel, setFuel] = useState('gas');
  const [epcStatus, setEpcStatus] = useState('valid-epc');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = postcode.trim().toUpperCase();

    if (!trimmed || !UK_POSTCODE_REGEX.test(trimmed)) {
      setError('Enter a valid UK postcode (for example GL53 8AB or OX28 4LJ).');
      setResult(null);
      pushCroEvent('form_validation_error', {
        form_id: 'uk_hero_postcode_check',
        field: 'postcode',
      });
      return;
    }

    setError('');
    const formatted = formatUkPostcode(trimmed);
    const county = resolveCountyFromUkPostcode(formatted);
    const busEligible = fuel !== 'existing-hp';

    setResult({
      postcode: formatted,
      county,
      fuel,
      epcStatus,
      busEligible,
    });

    pushCroEvent('funnel_step_complete', {
      step_name: 'uk_hero_postcode_check_completed',
      county: county ? county.id : 'outside_patch',
      current_fuel: fuel,
    });
  };

  const handleContinue = () => {
    if (!result) {
      return;
    }
    const params = new URLSearchParams({
      postcode: result.postcode,
      fuel: result.fuel,
      service: 'air-source-heat-pump',
    });
    router.push(`/contact?${params.toString()}#survey-form`);
  };

  return (
    <div className="border-2 border-[#1E293B] bg-white p-6">
      <div className="border-b-2 border-[#1E293B] pb-4">
        <p className="spec-code text-xs font-extrabold text-[#047857] uppercase">
          POSTCODE &amp; £7,500 BUS CHECK [DEMO]
        </p>
        <h2 className="mt-1 text-xl font-black text-[#1E293B]">
          Verify Local Crew Coverage &amp; Ofgem Grant Pathway
        </h2>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
        <div>
          <label htmlFor="hero-uk-postcode" className="block text-sm font-extrabold text-[#1E293B]">
            England Property Postcode
          </label>
          <input
            id="hero-uk-postcode"
            name="postcode"
            type="text"
            autoComplete="postal-code"
            placeholder="e.g. GL53 8AB or OX28 4LJ"
            value={postcode}
            onChange={(e) => setPostcode(e.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'hero-pc-err' : 'hero-pc-hint'}
            className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3.5 text-base font-bold text-[#1E293B] uppercase placeholder:normal-case placeholder:font-normal placeholder:text-slate-500"
          />
          {error ? (
            <p id="hero-pc-err" role="alert" className="mt-1.5 text-xs font-bold text-[#9A3412]">
              {error}
            </p>
          ) : (
            <p id="hero-pc-hint" className="mt-1.5 text-xs text-[#334155]">
              Direct depot dispatch across GL, OX, CV, WR, and SN postcodes.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="hero-uk-fuel" className="block text-sm font-extrabold text-[#1E293B]">
              Current Boiler / Fuel
            </label>
            <select
              id="hero-uk-fuel"
              value={fuel}
              onChange={(e) => setFuel(e.target.value)}
              className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3 text-sm font-semibold text-[#1E293B]"
            >
              <option value="gas">Mains Gas Boiler</option>
              <option value="oil">Kerosene / Oil Boiler</option>
              <option value="lpg">Bulk LPG Boiler</option>
              <option value="electric">Direct Electric / Storage</option>
            </select>
          </div>

          <div>
            <label htmlFor="hero-uk-epc" className="block text-sm font-extrabold text-[#1E293B]">
              Property EPC Status
            </label>
            <select
              id="hero-uk-epc"
              value={epcStatus}
              onChange={(e) => setEpcStatus(e.target.value)}
              className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3 text-sm font-semibold text-[#1E293B]"
            >
              <option value="valid-epc">Valid EPC (under 10 yrs)</option>
              <option value="need-epc">No EPC / Expired (we arrange)</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[56px] w-full items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-5 text-base font-extrabold text-white transition-colors hover:border-[#9A3412] hover:bg-[#9A3412]"
        >
          Check Postcode &amp; £7,500 Grant
        </button>

        <p className="text-xs font-medium text-[#334155]">
          Instant check without sharing personal details · Callback within 2 working hours if you request a survey [DEMO SLA].
        </p>
      </form>

      {result ? (
        <div
          aria-live="polite"
          className="mt-5 border-t-2 border-[#047857] bg-slate-50 p-4"
        >
          <p className="spec-code text-xs font-extrabold text-[#047857]">
            RESULT · {result.postcode} [DEMO]
          </p>

          {result.county ? (
            <>
              <p className="mt-1 text-base font-extrabold text-[#1E293B]">
                In-House Crew Covers {result.county.name}
              </p>
              <dl className="mt-3 grid grid-cols-1 gap-3 border-y border-slate-300 py-3 text-xs text-[#1E293B] sm:grid-cols-2 tabular-nums">
                <div>
                  <dt className="font-bold text-[#334155]">Survey Lead Time</dt>
                  <dd className="mt-0.5 font-extrabold">{result.county.surveyLeadTime}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#334155]">Ofgem BUS Grant + VAT</dt>
                  <dd className="mt-0.5 font-extrabold text-[#047857]">
                    £7,500 Grant + 0% HMRC VAT
                  </dd>
                </div>
              </dl>
              {result.epcStatus === 'need-epc' ? (
                <p className="mt-2 text-xs text-[#334155]">
                  Note: We book an accredited EPC alongside your MCS heat loss survey so your BUS voucher clears without delay.
                </p>
              ) : null}
              <button
                type="button"
                onClick={handleContinue}
                className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-4 text-sm font-extrabold text-white hover:bg-slate-900"
              >
                Book Heat Loss Survey for {result.postcode}
              </button>
            </>
          ) : (
            <div className="mt-1 text-sm text-[#1E293B]">
              <p className="font-bold">
                Postcode {result.postcode} is outside our standard GL, OX, CV, WR, and SN depot radius.
              </p>
              <p className="mt-1 text-xs text-[#334155]">
                For full Heat Pump + Solar PV packages across neighbouring English counties, submit an enquiry and our Cheltenham desk will confirm scheduling.
              </p>
              <button
                type="button"
                onClick={handleContinue}
                className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-4 text-sm font-extrabold text-white hover:bg-slate-900"
              >
                Request Regional Survey Check for {result.postcode}
              </button>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
