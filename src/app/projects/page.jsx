import ProjectsFilterClient from '@/components/ProjectsFilterClient';
import PhotoSlot from '@/components/PhotoSlot';

export const metadata = {
  title: 'England Retrofit Case Studies [DEMO]',
  description:
    'Filterable before-and-after air source heat pump and solar PV installations across Gloucestershire, Oxfordshire, Warwickshire, and Worcestershire [DEMO].',
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="pb-8">
        <p className="spec-code text-xs font-extrabold text-[#047857]">
          BEFORE &amp; AFTER RETROFIT LEDGER · ENGLAND [DEMO]
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B] sm:text-4xl">
          Documented Heat Pump &amp; Solar Installations by County
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#334155]">
          Filter sample handovers across Gloucestershire, Oxfordshire, Warwickshire, and Worcestershire. Every case study pairs side-by-side Before and After PhotoSlots ready for real site imagery.
        </p>
      </div>

      <ProjectsFilterClient />

      <section className="mt-14 border-t-2 border-[#1E293B] pt-10">
        <h2 className="text-2xl font-black text-[#1E293B]">
          Cheltenham Spares Depot &amp; Service Van Fleet Slots [DEMO]
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[#334155]">
          Dedicated local warehouse stock and directly operated breakdown vans keep response times short across our five-county patch.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <PhotoSlot
            tag="WAREHOUSE"
            aspect="16:10"
            label="[WAREHOUSE PHOTO: Unit 9 Staverton Technology Park heat pump, cylinder & valve stock, Cheltenham]"
            alt="Cheltenham warehouse and heat pump spares stock photo placeholder"
          />
          <PhotoSlot
            tag="FLEET"
            aspect="16:10"
            label="[FLEET PHOTO: Branded Gloucestershire, Oxfordshire & Warwickshire heating vans at GL51 depot]"
            alt="England service van fleet photo placeholder at Cheltenham depot"
          />
        </div>
      </section>
    </div>
  );
}
