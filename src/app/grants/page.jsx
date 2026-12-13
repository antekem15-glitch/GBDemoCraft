import Link from 'next/link';
import HeatLossEstimator from '@/components/HeatLossEstimator';

export const metadata = {
  title: '£7,500 Boiler Upgrade Scheme (BUS) & 0% VAT Guide (England)',
  description:
    'Step-by-step guide to the Ofgem £7,500 Boiler Upgrade Scheme grant, 0% HMRC VAT on energy-saving materials, EPC rules, and DNO G98/G99 approvals in England and Wales.',
};

const BUS_WORKFLOW = [
  {
    step: 'STAGE 01',
    title: 'MCS MIS 3005 Heat Loss Survey & EPC Check',
    body: 'Our surveyor measures every room, glazing area, wall type, and radiator output, checks boundary noise to MCS 020, and verifies that your England property holds a valid EPC (or arranges one cleanly).',
  },
  {
    step: 'STAGE 02',
    title: 'Ofgem £7,500 BUS Voucher & DNO Notification',
    body: 'We submit the Boiler Upgrade Scheme application to Ofgem on your behalf and lodge your electricity network DNO G98/G99 notification. You confirm consent via a short Ofgem email link.',
  },
  {
    step: 'STAGE 03',
    title: 'In-House Installation at 0% Domestic VAT',
    body: 'Our Gas Safe, F-Gas, and NICEIC crew decommissions your old boiler, fits the heat pump, cylinder, and upgraded emitters in 4 to 5 working days, and deducts £7,500 directly off your invoice.',
  },
  {
    step: 'STAGE 04',
    title: 'MCS Registration, BUS Redemption & Handover',
    body: 'We register your MCS installation certificate, redeem the BUS voucher directly with Ofgem, and walk you through weather-compensation controls and smart tariff scheduling.',
  },
];

export default function GrantsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b-2 border-[#1E293B] pb-8">
        <p className="spec-code text-xs font-extrabold text-[#047857]">
          ENGLAND &amp; WALES · OFGEM BUS &amp; HMRC ESM RELIEF
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B] sm:text-4xl">
          How the £7,500 Boiler Upgrade Scheme &amp; 0% VAT Work
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#334155]">
          You do not wait months for a government rebate cheque. As an MCS-certified installer, we claim the £7,500 Ofgem BUS grant for you and deduct it straight from your final invoice. Eligibility and scheme rules are governed by Ofgem and HMRC at the date of application.
        </p>
      </div>

      {/* Flat Statutory Grant Ledger */}
      <dl className="mt-8 grid grid-cols-1 divide-y-2 border-2 border-[#1E293B] bg-white md:grid-cols-3 md:divide-x-2 md:divide-y-0 divide-[#1E293B] tabular-nums">
        <div className="p-6">
          <dt className="spec-code text-xs font-extrabold text-[#334155]">
            AIR SOURCE HEAT PUMP BUS GRANT
          </dt>
          <dd className="mt-2 text-3xl font-black text-[#047857]">£7,500</dd>
          <dd className="mt-1 text-xs text-[#334155]">
            Flat upfront grant for eligible domestic properties in England &amp; Wales replacing fossil fuel or direct electric heating.
          </dd>
        </div>

        <div className="p-6">
          <dt className="spec-code text-xs font-extrabold text-[#334155]">
            HMRC ENERGY-SAVING MATERIALS VAT
          </dt>
          <dd className="mt-2 text-3xl font-black text-[#1E293B]">0% VAT</dd>
          <dd className="mt-1 text-xs text-[#334155]">
            Applies to qualifying residential heat pump, solar PV, and battery storage installations across Great Britain.
          </dd>
        </div>

        <div className="p-6">
          <dt className="spec-code text-xs font-extrabold text-[#334155]">
            SOLAR SMART EXPORT GUARANTEE (SEG)
          </dt>
          <dd className="mt-2 text-3xl font-black text-[#047857]">MCS Certified</dd>
          <dd className="mt-1 text-xs text-[#334155]">
            Every solar and hybrid battery install ships with MCS documentation required by UK energy suppliers for export payments.
          </dd>
        </div>
      </dl>

      {/* 4-Stage Process (2x2 Grid) */}
      <section aria-labelledby="bus-steps-heading" className="mt-12">
        <h2 id="bus-steps-heading" className="text-2xl font-black text-[#1E293B]">
          Four Stages From Survey to £7,500 Grant Deduction
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {BUS_WORKFLOW.map((item) => (
            <div key={item.step} className="border-t-4 border-[#1E293B] bg-white p-6">
              <span className="spec-code inline-block bg-[#1E293B] px-2.5 py-1 text-xs font-black text-white">
                {item.step}
              </span>
              <h3 className="mt-3 text-lg font-black text-[#1E293B]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334155]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-12">
        <HeatLossEstimator />
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/contact#survey-form"
          className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-8 text-base font-extrabold text-white hover:border-[#9A3412] hover:bg-[#9A3412]"
        >
          Book Your Pre-Grant MCS Heat Loss Survey
        </Link>
      </div>
    </div>
  );
}
