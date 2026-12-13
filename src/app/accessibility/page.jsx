import { COMPANY } from '@/data/siteData';

export const metadata = {
  title: 'Accessibility Statement (WCAG 2.2 Level AA & Equality Act 2010)',
  description:
    'Accessibility conformance statement aligned with WCAG 2.2 Level AA, EN 301 549 v3.2.1, and the UK Equality Act 2010.',
};

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-2 border-[#1E293B] bg-white p-6 sm:p-10">
        <p className="spec-code text-xs font-extrabold text-[#047857]">
          WCAG 2.2 LEVEL AA · EN 301 549 v3.2.1 · UK EQUALITY ACT 2010
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B]">
          Accessibility Statement
        </h1>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#334155]">
          <section>
            <h2 className="text-lg font-black text-[#1E293B]">
              1. Conformance Status
            </h2>
            <p className="mt-2">
              {COMPANY.name} is built to conform to <strong>WCAG 2.2 Level AA</strong> and <strong>EN 301 549 v3.2.1</strong>, supporting our reasonable adjustments duties under the <strong>Equality Act 2010</strong> in England and Wales.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1E293B]">
              2. Key WCAG 2.2 AA Controls Implemented
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong>Colour Contrast (&gt;= 4.5:1):</strong> All text, interactive controls, and specification ledgers meet or exceed 4.5:1 contrast.
              </li>
              <li>
                <strong>Focus Not Obscured (SC 2.4.11):</strong> Visible 3px focus indicators paired with <code>scroll-margin-top</code> offsets keep focused links and form inputs clear of the sticky navigation bar.
              </li>
              <li>
                <strong>Dragging Movements (SC 2.5.7):</strong> The Heat Loss Estimator slider includes dedicated <code>-10</code> and <code>+10</code> click/keyboard buttons so no dragging gesture is ever required.
              </li>
              <li>
                <strong>Touch Targets &amp; Spacing:</strong> Primary CTAs meet 56px minimum height with at least 16px separation between adjacent actions.
              </li>
              <li>
                <strong>Consistent Help (SC 3.2.6) &amp; Keyboard Modals:</strong> Direct phone and email support links sit in consistent header/footer positions; mobile navigation and cookie preference modals use <code>role=&quot;dialog&quot;</code> and close via Escape.
              </li>
              <li>
                <strong>Reduced Motion &amp; Screen Reader Alt Hygiene:</strong> Transitions respect <code>prefers-reduced-motion: reduce</code>, decorative SVGs carry <code>aria-hidden=&quot;true&quot;</code>, and team PhotoSlots avoid repeating visible engineer names.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1E293B]">
              3. Accessibility Feedback &amp; Alternative Formats
            </h2>
            <p className="mt-2">
              If you experience any accessibility difficulty or would like a heat pump quote or BUS grant checklist in large print or plain-text email format, contact our Cheltenham desk:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 tabular-nums">
              <li>
                Email:{' '}
                <a href={`mailto:${COMPANY.emailAccessibility}`} className="font-bold text-[#047857] underline">
                  {COMPANY.emailAccessibility}
                </a>
              </li>
              <li>
                Telephone:{' '}
                <a href={COMPANY.phoneGeneralHref} className="font-bold text-[#047857] underline">
                  {COMPANY.phoneGeneral}
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1E293B]">
              4. UK Enforcement &amp; Support Contacts
            </h2>
            <p className="mt-2">
              If you are unhappy with how we respond to an accessibility request in England or Wales, you can seek independent advice from the <strong>Equality Advisory and Support Service (EASS)</strong> (www.equalityadvisoryservice.com). Enforcement of the Equality Act 2010 in Great Britain is overseen by the <strong>Equality and Human Rights Commission (EHRC)</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
