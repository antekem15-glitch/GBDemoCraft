import Link from 'next/link';
import { SYSTEMS, COMPANY } from '@/data/siteData';

export const metadata = {
  title: 'Heat Pump, Solar PV & Hydronic Specifications',
  description:
    'Technical specifications and indicative UK VAT-transparent [DEMO] prices for Air Source Heat Pumps (£7,500 BUS), Solar PV & Battery (0% VAT), radiators, and 24/7 servicing in England.',
};

export default function SystemsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b-2 border-[#1E293B] pb-8">
        <p className="spec-code text-xs font-extrabold text-[#047857]">
          ENGLAND &amp; WALES M&amp;E SPECIFICATIONS · HMRC VAT TRANSPARENT [DEMO]
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B] sm:text-4xl">
          Air Source Heat Pumps, Solar PV &amp; Hydronic Engineering
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#334155]">
          Indicative [DEMO] starting prices below explicitly state UK VAT treatment (0% VAT on qualifying domestic energy-saving materials including heat pumps, solar PV, and batteries; 20% VAT on standalone servicing and repairs) with concrete reference scopes.
        </p>
      </div>

      <div className="mt-10 divide-y-2 divide-[#1E293B]">
        {SYSTEMS.map((sys) => (
          <section key={sys.id} id={sys.id} className="py-10 first:pt-0">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <span className="spec-code bg-[#1E293B] px-2.5 py-1 text-xs font-extrabold text-white">
                  {sys.specCode}
                </span>
                <h2 className="mt-3 text-2xl font-black text-[#1E293B]">
                  {sys.title}
                </h2>
              </div>
              <p className="border-2 border-[#047857] bg-white px-4 py-2 text-sm font-extrabold text-[#047857] tabular-nums">
                {sys.priceFromDemo}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-base leading-relaxed text-[#334155]">{sys.summary}</p>
                <h3 className="mt-5 text-xs font-extrabold tracking-wide text-[#1E293B] uppercase">
                  Engineering Deliverables
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#1E293B]">
                  {sys.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="spec-code font-black text-[#047857]">
                        +
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-l-4 border-[#047857] bg-white p-4 text-xs text-[#334155]">
                  <strong className="text-[#1E293B]">Representative Scope Example:</strong>{' '}
                  {sys.priceScopeDemo}
                </p>
              </div>

              <div className="flex flex-col justify-between border-2 border-[#1E293B] bg-white p-6 lg:col-span-5">
                <dl className="divide-y divide-slate-200 tabular-nums">
                  {sys.specs.map((spec) => (
                    <div key={spec.label} className="flex items-baseline justify-between gap-3 py-3 first:pt-0">
                      <dt className="text-xs font-bold text-[#334155] uppercase">
                        {spec.label}
                      </dt>
                      <dd className="text-right text-sm font-extrabold text-[#1E293B]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/contact?service=${sys.id}#survey-form`}
                    className="inline-flex min-h-[56px] flex-1 items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-5 text-sm font-extrabold text-white hover:border-[#9A3412] hover:bg-[#9A3412]"
                  >
                    Request Survey Quote
                  </Link>
                  {sys.id === 'emergency-servicing' ? (
                    <a
                      href={COMPANY.phoneEmergencyHref}
                      className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-5 text-sm font-extrabold text-white tabular-nums hover:bg-slate-900"
                    >
                      Call {COMPANY.phoneEmergency}
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
