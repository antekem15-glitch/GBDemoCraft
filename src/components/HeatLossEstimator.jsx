'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { pushCroEvent } from '@/lib/consentManager';

const HOUSE_TYPES = [
  { id: 'semi-detached', label: '1930s / Modern Semi', factor: 1.0 },
  { id: 'detached', label: 'Detached House', factor: 1.15 },
  { id: 'stone-cottage', label: 'Cotswold / Solid-Wall', factor: 1.25 },
  { id: 'terrace', label: 'Terraced / Townhouse', factor: 0.88 },
];

const FABRIC_PROFILES = [
  { id: 'upgraded', label: 'Cavity Wall + 270mm Loft Insulation', wPerM2: 46, note: 'Ideal for 40 C flow temperatures' },
  { id: 'standard', label: 'Standard 1980s / 2000s Double Glazing', wPerM2: 58, note: 'Typical 43 C to 45 C design flow' },
  { id: 'solid', label: 'Older Solid Stone / Pre-1930 Fabric', wPerM2: 72, note: 'Requires high-output emitters or R290 unit' },
];

const FUEL_FACTORS_DEMO = {
  gas: { label: 'Mains Gas Boiler', multiplier: 1.15 },
  oil: { label: 'Kerosene Oil Boiler', multiplier: 1.42 },
  lpg: { label: 'Bulk LPG Boiler', multiplier: 1.58 },
  electric: { label: 'Direct Electric / Night Storage', multiplier: 1.95 },
};

export default function HeatLossEstimator() {
  const router = useRouter();
  const [houseType, setHouseType] = useState('semi-detached');
  const [floorArea, setFloorArea] = useState(145);
  const [fabric, setFabric] = useState('standard');
  const [fuel, setFuel] = useState('gas');
  const [includeSolar, setIncludeSolar] = useState(true);

  const estimate = useMemo(() => {
    const typeObj = HOUSE_TYPES.find((h) => h.id === houseType) || HOUSE_TYPES[0];
    const fabObj = FABRIC_PROFILES.find((f) => f.id === fabric) || FABRIC_PROFILES[1];
    const fuelObj = FUEL_FACTORS_DEMO[fuel] || FUEL_FACTORS_DEMO.gas;

    const rawKw = (floorArea * fabObj.wPerM2 * typeObj.factor) / 1000;
    const recommendedKw = Math.max(5, Math.min(16, Math.ceil(rawKw)));
    const busGrant = 7500;
    const grossHpDemo = 9800 + recommendedKw * 420;
    const netHpDemo = Math.max(4500, grossHpDemo - busGrant);

    // Illustrative [DEMO] annual running-cost difference only
    const hpAnnualDemo = Math.round(floorArea * (includeSolar ? 5.9 : 7.8));
    const oldAnnualDemo = Math.round(hpAnnualDemo * fuelObj.multiplier);
    const annualDeltaDemo = Math.max(180, oldAnnualDemo - hpAnnualDemo);

    return {
      recommendedKw,
      busGrant,
      netHpDemo,
      annualDeltaDemo,
      fabricNote: fabObj.note,
      fuelLabel: fuelObj.label,
    };
  }, [houseType, floorArea, fabric, fuel, includeSolar]);

  const stepArea = (delta) => {
    setFloorArea((prev) => Math.max(65, Math.min(320, prev + delta)));
  };

  const handleCarryToSurvey = () => {
    pushCroEvent('funnel_step_complete', {
      step_name: 'uk_heat_loss_estimator_submitted',
      recommended_kw: estimate.recommendedKw,
      include_solar: includeSolar,
    });
    const params = new URLSearchParams({
      service: includeSolar ? 'heat-pump-solar' : 'air-source-heat-pump',
      property: houseType,
      fuel,
      kw: String(estimate.recommendedKw),
    });
    router.push(`/contact?${params.toString()}#survey-form`);
  };

  return (
    <section
      id="estimator"
      aria-labelledby="uk-estimator-heading"
      className="border-2 border-[#1E293B] bg-white"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#1E293B] bg-[#1E293B] px-6 py-5 text-white">
        <div>
          <p className="spec-code text-xs font-extrabold text-[#FDBA74]">
            MCS PRE-SURVEY WORKBENCH [DEMO]
          </p>
          <h2 id="uk-estimator-heading" className="mt-1 text-2xl font-black">
            Heat Pump Output &amp; £7,500 BUS Net Cost Estimator
          </h2>
        </div>
        <p className="max-w-md text-xs text-slate-200">
          Indicative [DEMO] guide only. Binding quotes follow an on-site MCS MIS 3005 room-by-room heat loss calculation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Input Controls */}
        <div className="space-y-6 p-6 sm:p-8 lg:col-span-7 lg:border-r-2 lg:border-[#1E293B]">
          <fieldset>
            <legend className="text-sm font-extrabold text-[#1E293B]">
              1. Property Construction
            </legend>
            <div className="mt-2.5 grid grid-cols-2 gap-3">
              {HOUSE_TYPES.map((item) => {
                const selected = houseType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setHouseType(item.id)}
                    className={`min-h-[48px] border-2 px-3.5 py-2 text-left text-sm font-bold transition-colors ${
                      selected
                        ? 'border-[#1E293B] bg-[#1E293B] text-white'
                        : 'border-slate-300 bg-white text-[#1E293B] hover:border-[#1E293B]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Floor Area with Explicit Click Controls (WCAG 2.2 SC 2.5.7) */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="uk-floor-area" className="text-sm font-extrabold text-[#1E293B]">
                2. Total Heated Floor Area (m2)
              </label>
              <span className="spec-code bg-[#1E293B] px-3 py-1 text-sm font-black text-white">
                {floorArea} m2
              </span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() => stepArea(-10)}
                aria-label="Reduce floor area by 10 square metres"
                className="min-h-[48px] min-w-[48px] shrink-0 border-2 border-[#1E293B] bg-white text-sm font-extrabold text-[#1E293B] hover:bg-slate-100"
              >
                -10
              </button>
              <input
                id="uk-floor-area"
                type="range"
                min={65}
                max={320}
                step={5}
                value={floorArea}
                onChange={(e) => setFloorArea(Number(e.target.value))}
                className="h-3 w-full accent-[#047857]"
              />
              <button
                type="button"
                onClick={() => stepArea(10)}
                aria-label="Increase floor area by 10 square metres"
                className="min-h-[48px] min-w-[48px] shrink-0 border-2 border-[#1E293B] bg-white text-sm font-extrabold text-[#1E293B] hover:bg-slate-100"
              >
                +10
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="uk-calc-fuel" className="block text-sm font-extrabold text-[#1E293B]">
                3. Current Heating Fuel
              </label>
              <select
                id="uk-calc-fuel"
                value={fuel}
                onChange={(e) => setFuel(e.target.value)}
                className="mt-2 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3 text-sm font-semibold text-[#1E293B]"
              >
                <option value="gas">Mains Gas Boiler</option>
                <option value="oil">Kerosene Oil Boiler</option>
                <option value="lpg">Bulk LPG Boiler</option>
                <option value="electric">Direct Electric / Night Storage</option>
              </select>
            </div>

            <div>
              <label htmlFor="uk-calc-fabric" className="block text-sm font-extrabold text-[#1E293B]">
                4. Insulation &amp; Glazing
              </label>
              <select
                id="uk-calc-fabric"
                value={fabric}
                onChange={(e) => setFabric(e.target.value)}
                className="mt-2 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3 text-sm font-semibold text-[#1E293B]"
              >
                {FABRIC_PROFILES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label
            htmlFor="uk-calc-solar"
            className="flex items-start gap-3 border-t-2 border-slate-200 pt-4"
          >
            <input
              id="uk-calc-solar"
              type="checkbox"
              checked={includeSolar}
              onChange={(e) => setIncludeSolar(e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-[#047857]"
            />
            <span className="text-sm text-[#1E293B]">
              <strong className="block font-extrabold">
                Add Solar PV + Hybrid Battery Pairing (0% Domestic VAT)
              </strong>
              <span className="text-xs text-[#334155]">
                Combines off-peak smart tariff battery charging with Smart Export Guarantee (SEG) daytime export.
              </span>
            </span>
          </label>
        </div>

        {/* Flat Engineering Ledger Output (zero nested boxes) */}
        <div className="flex flex-col justify-between bg-slate-50 p-6 sm:p-8 lg:col-span-5">
          <div>
            <p className="spec-code text-xs font-extrabold text-[#047857]">
              INDICATIVE SPEC LEDGER [DEMO]
            </p>

            <dl className="mt-4 divide-y-2 divide-slate-300 border-y-2 border-[#1E293B] tabular-nums">
              <div className="py-4">
                <dt className="text-xs font-bold text-[#334155] uppercase">
                  Estimated Heat Pump Size [DEMO]
                </dt>
                <dd className="mt-1 text-3xl font-black text-[#1E293B]">
                  {estimate.recommendedKw} kW
                </dd>
                <dd className="mt-0.5 text-xs text-[#334155]">{estimate.fabricNote}</dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-bold text-[#334155] uppercase">
                  Ofgem BUS Grant (Deducted Upfront)
                </dt>
                <dd className="mt-1 text-3xl font-black text-[#047857]">
                  £{estimate.busGrant.toLocaleString('en-GB')}
                </dd>
                <dd className="mt-0.5 text-xs text-[#334155]">
                  Plus 0% HMRC VAT on qualifying domestic energy-saving materials.
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-bold text-[#334155] uppercase">
                  Indicative Net Heat Pump Guide [DEMO]
                </dt>
                <dd className="mt-1 text-2xl font-black text-[#1E293B]">
                  From £{estimate.netHpDemo.toLocaleString('en-GB')} net [DEMO]
                </dd>
                <dd className="mt-0.5 text-xs text-[#334155]">
                  Illustrative fuel delta vs. {estimate.fuelLabel}: ~£{estimate.annualDeltaDemo.toLocaleString('en-GB')}/yr [DEMO].
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={handleCarryToSurvey}
              className="inline-flex min-h-[56px] w-full items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-5 text-base font-extrabold text-white transition-colors hover:border-[#9A3412] hover:bg-[#9A3412]"
            >
              Send {estimate.recommendedKw} kW Spec for Fixed Survey Quote
            </button>
            <p className="mt-2 text-xs text-[#334155]">
              Pre-fills your property profile straight into our Cheltenham engineering desk form.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
