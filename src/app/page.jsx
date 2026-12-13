import Link from 'next/link';
import {
  ACCREDITATIONS,
  COMPANY,
  PROJECTS,
  REVIEWS_DEMO,
  TEAM_MEMBERS,
} from '@/data/siteData';
import PostcodeHeroCheck from '@/components/PostcodeHeroCheck';
import SystemsSpecSheet from '@/components/SystemsSpecSheet';
import HeatLossEstimator from '@/components/HeatLossEstimator';
import EnglandServiceMap from '@/components/EnglandServiceMap';
import PhotoSlot from '@/components/PhotoSlot';
import FaqAccordion from '@/components/FaqAccordion';
import LeadCaptureForm from '@/components/LeadCaptureForm';

export default function HomePage() {
  const featuredProjects = PROJECTS.slice(0, 2);
  const featuredTeam = TEAM_MEMBERS.slice(0, 3);

  return (
    <div>
      {/* HERO: 7/5 Asymmetric Split, Zero Decorative Eyebrow Pill Above H1 */}
      <section className="border-b-2 border-[#1E293B] bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left Focal Reading Axis */}
            <div className="lg:col-span-7">
              <h1 className="text-3xl font-black tracking-tight text-[#1E293B] sm:text-5xl sm:leading-[1.08]">
                Air Source Heat Pumps &amp; Solar PV Engineered for Gloucestershire, Oxfordshire &amp; the Cotswolds.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
                We size every retrofit to MCS MIS 3005 room-by-room heat loss standards, deduct the £7,500 Ofgem Boiler Upgrade Scheme grant upfront at 0% HMRC VAT, and employ our own Gas Safe, F-Gas, and NICEIC engineers in Cheltenham.
              </p>

              {/* Primary Focal CTA + Direct 24/7 Emergency Callout (Fitts's Law: min-h-[56px], gap-4) */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#survey-form"
                  className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-6 text-base font-extrabold text-white transition-colors hover:border-[#9A3412] hover:bg-[#9A3412]"
                >
                  Book MCS Heat Loss Survey
                </a>
                <a
                  href={COMPANY.phoneEmergencyHref}
                  className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-6 text-base font-extrabold text-white tabular-nums transition-colors hover:bg-slate-900"
                >
                  24/7 Heating Breakdown: {COMPANY.phoneEmergency}
                </a>
              </div>
              <p className="mt-2.5 text-xs font-semibold text-[#334155]">
                Fixed quotes only after room measurements · Engineer callback within 2 working hours [DEMO SLA].
              </p>

              {/* Flat Horizontal Telemetry Ledger (zero nested boxes) */}
              <dl className="mt-9 grid grid-cols-1 divide-y-2 border-y-2 border-[#1E293B] sm:grid-cols-3 sm:divide-x-2 sm:divide-y-0 divide-[#1E293B] tabular-nums">
                <div className="py-4 sm:pr-4">
                  <dt className="spec-code text-xs font-bold text-[#334155]">
                    GOOGLE RATING [DEMO]
                  </dt>
                  <dd className="mt-1 text-2xl font-black text-[#1E293B]">
                    {COMPANY.googleRatingDemo}
                  </dd>
                  <dd className="text-xs font-bold text-[#047857]">
                    {COMPANY.reviewCountDemo}
                  </dd>
                </div>

                <div className="py-4 sm:px-4">
                  <dt className="spec-code text-xs font-bold text-[#334155]">
                    ENGLAND RETROFITS [DEMO]
                  </dt>
                  <dd className="mt-1 text-2xl font-black text-[#1E293B]">
                    740+ Homes
                  </dd>
                  <dd className="text-xs font-semibold text-[#334155]">
                    GL, OX, CV, WR &amp; SN [DEMO]
                  </dd>
                </div>

                <div className="py-4 sm:pl-4">
                  <dt className="spec-code text-xs font-bold text-[#334155]">
                    OFGEM BUS + VAT RELIEF
                  </dt>
                  <dd className="mt-1 text-2xl font-black text-[#047857]">
                    £7,500 + 0% VAT
                  </dd>
                  <dd className="text-xs font-semibold text-[#334155]">
                    Deducted upfront on invoice
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Interactive UK Postcode & BUS Checker */}
            <div className="lg:col-span-5">
              <PostcodeHeroCheck />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Interactive British M&E Specification Sheet (RHYTHM 3, varied layout) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="spec-code text-xs font-extrabold text-[#047857]">
              M&amp;E SPECIFICATION INDEX · ENGLAND &amp; WALES
            </p>
            <h2 className="mt-1 text-2xl font-black text-[#1E293B] sm:text-3xl">
              Compare Heating, Solar &amp; Hydronic Packages Side by Side
            </h2>
          </div>
          <Link
            href="/systems"
            className="inline-flex min-h-[48px] items-center justify-center border-2 border-[#1E293B] bg-white px-4 text-sm font-extrabold text-[#1E293B] hover:bg-slate-100"
          >
            View All Four Full Spec Sheets
          </Link>
        </div>

        <div className="mt-6">
          <SystemsSpecSheet />
        </div>
      </section>

      {/* SECTION 3: Interactive Heat Loss & £7,500 BUS Estimator */}
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <HeatLossEstimator />
      </div>

      {/* SECTION 4: Before & After Case Studies (Editorial Alternating Bands) */}
      <section className="border-y-2 border-[#1E293B] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#1E293B] pb-6">
            <div>
              <p className="spec-code text-xs font-extrabold text-[#047857]">
                VERIFIED HANDOVER STRUCTURE · ZERO STOCK PHOTOGRAPHY
              </p>
              <h2 className="mt-1 text-2xl font-black text-[#1E293B] sm:text-3xl">
                Before &amp; After Retrofits in Gloucestershire &amp; Oxfordshire [DEMO]
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex min-h-[48px] items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-5 text-sm font-extrabold text-white hover:bg-slate-900"
            >
              Filter All England Projects
            </Link>
          </div>

          <div className="mt-10 divide-y-2 divide-[#1E293B]">
            {featuredProjects.map((project) => (
              <article key={project.id} className="py-10 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <p className="spec-code text-xs font-extrabold text-[#047857]">
                      {project.specCode} · {project.location}
                    </p>
                    <h3 className="mt-1 text-2xl font-black text-[#1E293B]">
                      {project.title}
                    </h3>
                  </div>
                  <span className="spec-code bg-[#1E293B] px-3 py-1 text-xs font-extrabold text-white">
                    EPC {project.epcBefore} to {project.epcAfter} · Flow {project.designFlowTemp}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <PhotoSlot
                    tag="BEFORE"
                    aspect="4:3"
                    label={project.beforeSlot.code}
                    alt={project.beforeSlot.alt}
                  />
                  <PhotoSlot
                    tag="AFTER"
                    aspect="4:3"
                    label={project.afterSlot.code}
                    alt={project.afterSlot.alt}
                  />
                </div>

                <p className="mt-5 max-w-4xl text-sm leading-relaxed text-[#334155]">
                  <strong className="text-[#1E293B]">{project.unitInstalled}:</strong>{' '}
                  {project.engineeringNote}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Interactive 5-County England Dispatch Map */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <EnglandServiceMap />
      </div>

      {/* SECTION 6: In-House Engineers & Spatial-Proximity UK Accreditations */}
      <section className="border-y-2 border-[#1E293B] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="spec-code text-xs font-extrabold text-[#047857]">
                DIRECTLY EMPLOYED CHELTENHAM ENGINEERS
              </p>
              <h2 className="mt-1 text-2xl font-black text-[#1E293B] sm:text-3xl">
                MCS Designers, Gas Safe &amp; NICEIC Specialists Under One Roof [DEMO]
              </h2>
            </div>
            <Link
              href="/team"
              className="inline-flex min-h-[48px] items-center justify-center border-2 border-[#1E293B] bg-white px-5 text-sm font-extrabold text-[#1E293B] hover:bg-slate-100"
            >
              Meet All 6 Engineers &amp; Fleet
            </Link>
          </div>

          {/* Flat Accreditation Bar in Direct Spatial Proximity to Team Portraits */}
          <dl className="mt-6 grid grid-cols-1 divide-y-2 border-y-2 border-[#047857] bg-slate-50 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x-2 lg:divide-y-0 divide-slate-300">
            {ACCREDITATIONS.map((badge) => (
              <div key={badge.code} className="p-4">
                <dt className="spec-code text-xs font-black text-[#047857]">
                  {badge.code}
                </dt>
                <dd className="mt-1 text-sm font-extrabold text-[#1E293B]">
                  {badge.title}
                </dd>
                <dd className="mt-1 text-xs text-[#334155]">{badge.detail}</dd>
              </div>
            ))}
          </dl>

          {/* 3-Column Uniform 3:4 Portrait Grid (Zero Stock Photos) */}
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {featuredTeam.map((member) => (
              <article key={member.id} className="flex flex-col">
                <PhotoSlot
                  tag="TEAM"
                  aspect="3:4"
                  label={member.slotLabel}
                  alt={member.altText}
                />
                <h3 className="mt-4 text-lg font-black text-[#1E293B]">
                  {member.name}
                </h3>
                <p className="text-sm font-bold text-[#047857]">{member.role}</p>
                <p className="mt-1 text-xs font-semibold text-[#334155]">
                  {member.qualification}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: Sample UK Homeowner Reviews (Initials Avatars + Verification Transparency) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#1E293B] pb-5">
          <div>
            <p className="spec-code text-xs font-extrabold text-[#047857]">
              REVIEW AUTHENTICITY DISCLOSURE · UK DMCC ACT COMPLIANT STRUCTURE
            </p>
            <h2 className="mt-1 text-2xl font-black text-[#1E293B] sm:text-3xl">
              Homeowner Feedback Across GL, OX &amp; WR Postcodes [DEMO]
            </h2>
          </div>
          <p className="max-w-md text-xs font-medium text-[#334155]">
            Verification Statement: Production reviews are matched strictly against completed MCS installation certificates. The entries below are clearly marked fictional [DEMO] placeholders with initials avatars only.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {REVIEWS_DEMO.map((review) => (
            <blockquote
              key={review.id}
              className="m-0 flex flex-col justify-between border-t-4 border-[#1E293B] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="spec-code flex h-11 w-11 shrink-0 items-center justify-center bg-[#1E293B] text-sm font-black text-white"
                    >
                      {review.initials}
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-[#1E293B]">
                        {review.author}
                      </p>
                      <p className="text-xs font-semibold text-[#334155]">
                        {review.location}
                      </p>
                    </div>
                  </div>
                  <span className="spec-code bg-[#047857] px-2 py-0.5 text-xs font-extrabold text-white">
                    {review.rating}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#334155]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-5 border-t border-slate-200 pt-3 text-xs font-bold text-[#1E293B]">
                Installed Scope: {review.project}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* SECTION 8: England Technical FAQ + Direct Survey Lead Form */}
      <section className="border-t-2 border-[#1E293B] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="spec-code text-xs font-extrabold text-[#047857]">
                ENGLAND &amp; WALES HEAT PUMP FAQ
              </p>
              <h2 className="mt-1 text-2xl font-black text-[#1E293B]">
                Straight Engineering Answers Before You Book
              </h2>
              <p className="mt-2 text-sm text-[#334155]">
                Clear facts on the £7,500 Ofgem BUS voucher, 0% HMRC VAT, Permitted Development sound rules, and DNO G98/G99 applications.
              </p>
              <div className="mt-6">
                <FaqAccordion />
              </div>
            </div>

            <div className="lg:col-span-7">
              <LeadCaptureForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
