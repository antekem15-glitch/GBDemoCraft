import Link from 'next/link';
import { ACCREDITATIONS, COMPANY, TEAM_MEMBERS } from '@/data/siteData';
import PhotoSlot from '@/components/PhotoSlot';

export const metadata = {
  title: 'In-House Engineering Team & UK Accreditations [DEMO]',
  description:
    'Meet our fictional [DEMO] MCS designers, Gas Safe technicians, NICEIC electricians, and breakdown engineers based in Cheltenham, Gloucestershire. Zero stock portraits.',
};

export default function TeamPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b-2 border-[#1E293B] pb-8">
        <p className="spec-code text-xs font-extrabold text-[#047857]">
          DIRECTLY EMPLOYED ENGLAND CREW · ANTI-STOCK-PHOTO POLICY [DEMO]
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B] sm:text-4xl">
          The Engineers Who Design, Install &amp; Maintain Your System
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#334155]">
          Every mechanical, electrical, and acoustic sign-off stays inside our Cheltenham team. All six profiles below are clearly marked fictional [DEMO] entries rendered with uniform 3:4 PhotoSlots, ready for verified staff portraits once written UK GDPR consent is signed.
        </p>
      </div>

      {/* Spatial Proximity Accreditations Strip */}
      <section aria-labelledby="uk-acc-heading" className="mt-8">
        <h2 id="uk-acc-heading" className="text-lg font-black text-[#1E293B]">
          UK Trade Registrations &amp; Liability Cover [DEMO]
        </h2>
        <dl className="mt-4 grid grid-cols-1 divide-y-2 border-2 border-[#047857] bg-white sm:grid-cols-2 lg:grid-cols-4 lg:divide-x-2 lg:divide-y-0 divide-slate-300">
          {ACCREDITATIONS.map((item) => (
            <div key={item.code} className="p-4">
              <dt className="spec-code text-xs font-black text-[#047857]">{item.code}</dt>
              <dd className="mt-1 text-sm font-extrabold text-[#1E293B]">{item.title}</dd>
              <dd className="mt-1 text-xs text-[#334155]">{item.detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs font-semibold text-[#334155] tabular-nums">
          Operational Cover: {COMPANY.insuranceDemo} · Registered Depot: {COMPANY.registeredOffice}
        </p>
      </section>

      {/* 3-Column Uniform 3:4 Team Directory */}
      <section aria-labelledby="uk-team-grid-heading" className="mt-12">
        <h2 id="uk-team-grid-heading" className="text-2xl font-black text-[#1E293B]">
          MCS Designers, Electricians &amp; 24/7 Breakdown Engineers [DEMO]
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.id} className="flex flex-col border-t-2 border-[#1E293B] pt-5">
              <PhotoSlot
                tag="TEAM"
                aspect="3:4"
                label={member.slotLabel}
                alt={member.altText}
              />
              <h3 className="mt-4 text-lg font-black text-[#1E293B]">{member.name}</h3>
              <p className="text-sm font-bold text-[#047857]">{member.role}</p>
              <p className="mt-1 text-xs font-semibold text-[#334155]">
                {member.qualification}
              </p>
              <p className="mt-1 text-xs font-bold text-[#1E293B] tabular-nums">
                {member.experience}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#334155]">{member.bio}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Fleet & Warehouse Proof Slots */}
      <section className="mt-14 border-t-2 border-[#1E293B] pt-10">
        <h2 className="text-2xl font-black text-[#1E293B]">
          Staverton Depot &amp; Rapid-Response Van Fleet [DEMO]
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <PhotoSlot
            tag="FLEET"
            aspect="16:10"
            label="[FLEET PHOTO: 6 branded heating & electrical engineering vans at Staverton Technology Park, GL51]"
            alt="Cheltenham engineering van fleet photo placeholder"
          />
          <PhotoSlot
            tag="WAREHOUSE"
            aspect="16:10"
            label="[WAREHOUSE PHOTO: Pre-plumbed unvented cylinders, R290 monoblocs & breakdown spares, GL51]"
            alt="Cheltenham spares warehouse photo placeholder"
          />
        </div>
      </section>

      <section className="mt-12 border-2 border-[#1E293B] bg-[#1E293B] p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-black">
              Talk Directly With Our Cheltenham Engineering Desk
            </h2>
            <p className="mt-1.5 text-sm text-slate-200">
              Schedule a full MCS MIS 3005 room-by-room heat loss survey across GL, OX, CV, WR, or SN postcodes.
            </p>
          </div>
          <Link
            href="/contact#survey-form"
            className="inline-flex min-h-[56px] shrink-0 items-center justify-center whitespace-nowrap border-2 border-[#C2410C] bg-[#C2410C] px-6 text-sm font-extrabold text-white hover:border-[#9A3412] hover:bg-[#9A3412]"
          >
            Book Heat Loss Survey
          </Link>
        </div>
      </section>
    </div>
  );
}
