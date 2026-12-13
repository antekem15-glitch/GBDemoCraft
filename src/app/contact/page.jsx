import { Suspense } from 'react';
import { COMPANY } from '@/data/siteData';
import ContactFormWithParams from '@/components/ContactFormWithParams';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import TwoClickMapEmbed from '@/components/TwoClickMapEmbed';
import PhotoSlot from '@/components/PhotoSlot';

export const metadata = {
  title: 'Book Heat Loss Survey & 24/7 Emergency Breakdown [DEMO]',
  description:
    'Request an MCS heat loss survey, £7,500 BUS quote, or 24/7 heating breakdown engineer across Gloucestershire, Oxfordshire, Warwickshire, Worcestershire, and Wiltshire [DEMO].',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b-2 border-[#1E293B] pb-8">
        <p className="spec-code text-xs font-extrabold text-[#047857]">
          CHELTENHAM ENGINEERING DESK &amp; 24/7 DISPATCH [DEMO]
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B] sm:text-4xl">
          Book a Heat Pump Survey or Call Our Emergency Breakdown Line
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#334155]">
          Reach our Staverton Technology Park engineering desk directly for planned £7,500 BUS retrofits, solar battery pairing, or urgent no-heat faults.
        </p>
      </div>

      {/* Prominent 24/7 Breakdown Strip */}
      <section
        id="emergency"
        aria-labelledby="uk-emergency-heading"
        className="mt-8 border-2 border-[#1E293B] bg-[#1E293B] p-6 text-white"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="spec-code text-xs font-extrabold text-[#FDBA74]">
              24/7 HEATING BREAKDOWN · PRIORITY DIRECT CALL
            </p>
            <h2 id="uk-emergency-heading" className="mt-1 text-xl font-black">
              No Heating or Hot Water Right Now? Telephone Directly for Immediate Engineer Triage.
            </h2>
            <p className="mt-1 text-sm text-slate-200">
              Calling directly gives fastest resolution on heat pump lockouts, pressure drops, and diverter valve faults across GL, OX, CV, WR, and SN postcodes.
            </p>
          </div>
          <a
            href={COMPANY.phoneEmergencyHref}
            className="inline-flex min-h-[56px] shrink-0 items-center justify-center whitespace-nowrap border-2 border-[#C2410C] bg-[#C2410C] px-6 text-base font-extrabold text-white tabular-nums hover:border-[#9A3412] hover:bg-[#9A3412]"
          >
            Call 24/7: {COMPANY.phoneEmergency}
          </a>
        </div>
      </section>

      <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Suspense fallback={<LeadCaptureForm />}>
            <ContactFormWithParams />
          </Suspense>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="border-2 border-[#1E293B] bg-white p-6">
            <h2 className="text-lg font-black text-[#1E293B]">
              Cheltenham Depot &amp; Contact Details [DEMO]
            </h2>
            <dl className="mt-4 space-y-3 text-sm text-[#334155] tabular-nums">
              <div>
                <dt className="font-extrabold text-[#1E293B]">Registered Office &amp; Depot</dt>
                <dd>{COMPANY.registeredOffice}</dd>
              </div>
              <div>
                <dt className="font-extrabold text-[#1E293B]">Surveys &amp; BUS Grant Desk</dt>
                <dd>
                  <a
                    href={COMPANY.phoneGeneralHref}
                    className="font-bold text-[#047857] underline underline-offset-4"
                  >
                    {COMPANY.phoneGeneral}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-extrabold text-[#1E293B]">24/7 Emergency Breakdown</dt>
                <dd>
                  <a
                    href={COMPANY.phoneEmergencyHref}
                    className="font-bold text-[#C2410C] underline underline-offset-4"
                  >
                    {COMPANY.phoneEmergency}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-extrabold text-[#1E293B]">Email</dt>
                <dd>
                  <a
                    href={`mailto:${COMPANY.emailGeneral}`}
                    className="font-bold text-[#047857] underline underline-offset-4"
                  >
                    {COMPANY.emailGeneral}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-extrabold text-[#1E293B]">Hours</dt>
                <dd>{COMPANY.hours}</dd>
              </div>
            </dl>
          </div>

          <TwoClickMapEmbed />

          <PhotoSlot
            tag="WAREHOUSE"
            aspect="16:10"
            label="[WAREHOUSE PHOTO: Unit 9 Staverton Technology Park live heat pump test bay & spares counter, Cheltenham]"
            alt="Cheltenham depot test bay and spares counter photo placeholder"
          />
        </div>
      </div>
    </div>
  );
}
