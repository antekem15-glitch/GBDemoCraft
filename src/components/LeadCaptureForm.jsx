'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { pushCroEvent } from '@/lib/consentManager';
import ThankYouView from '@/components/ThankYouView';

const UK_POSTCODE_REGEX = /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i;

const SERVICE_OPTIONS = [
  { value: 'air-source-heat-pump', label: 'Air Source Heat Pump Retrofit (£7,500 BUS)', offerId: 'uk_offer_ashp_bus' },
  { value: 'heat-pump-solar', label: 'Heat Pump + Solar PV & Battery Package', offerId: 'uk_offer_solar_battery' },
  { value: 'solar-pv-battery', label: 'Solar PV & Hybrid Battery Storage Only', offerId: 'uk_offer_solar_battery' },
  { value: 'hydronics-emitters', label: 'Low-Temp Radiators / Underfloor Heating', offerId: 'uk_offer_hydronics' },
  { value: 'emergency-servicing', label: '24/7 Heating Breakdown / Annual Service', offerId: 'uk_offer_emergency_service' },
];

export default function LeadCaptureForm({
  initialPostcode = '',
  initialFuel = 'gas',
  initialService = 'air-source-heat-pump',
  initialProperty = 'semi-detached',
  initialKw = '',
}) {
  const idempotencyKeyRef = useRef(
    `cst-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
  );

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    postcode: initialPostcode,
    serviceType: initialService,
    currentFuel: initialFuel,
    propertyType: initialProperty,
    estimatedKw: initialKw,
    projectNotes: '',
    ukGdprConsent: false,
    pecrMarketingOptIn: false,
    website_url: '', // Honeypot trap
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      postcode: initialPostcode || prev.postcode,
      currentFuel: initialFuel || prev.currentFuel,
      serviceType: initialService || prev.serviceType,
      propertyType: initialProperty || prev.propertyType,
      estimatedKw: initialKw || prev.estimatedKw,
    }));
  }, [initialPostcode, initialFuel, initialService, initialProperty, initialKw]);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const validateClient = () => {
    const nextErrors = {};
    if (formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.phone.replace(/[^0-9+]/g, '').length < 9) {
      nextErrors.phone = 'Please enter a valid UK mobile or landline number.';
    }
    if (!UK_POSTCODE_REGEX.test(formData.postcode.trim())) {
      nextErrors.postcode = 'Please enter a valid UK postcode (for example GL53 8AB).';
    }
    if (!formData.ukGdprConsent) {
      nextErrors.ukGdprConsent =
        'Please confirm the Privacy Policy notice so we can process your enquiry under UK GDPR.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setSubmitError('Please check the highlighted required fields below before submitting.');
      const fieldIdMap = {
        fullName: 'uk-lead-name',
        postcode: 'uk-lead-postcode',
        phone: 'uk-lead-phone',
        email: 'uk-lead-email',
        ukGdprConsent: 'uk-lead-gdpr',
      };
      const firstKey = Object.keys(clientErrors)[0];
      const firstEl = firstKey ? document.getElementById(fieldIdMap[firstKey]) : null;
      if (firstEl) {
        firstEl.focus();
      }
      pushCroEvent('form_validation_error', {
        form_id: 'uk_lead_capture_main',
        invalid_fields: Object.keys(clientErrors).join(','),
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/lead-capture', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKeyRef.current,
        },
        body: JSON.stringify(formData),
      });

      const payload = await response.json();

      if (!response.ok) {
        if (payload?.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload?.error ||
            'Could not submit your request automatically. Please telephone 01242 555 014 directly.'
        );
        pushCroEvent('form_validation_error', {
          form_id: 'uk_lead_capture_main',
          status: response.status,
        });
        return;
      }

      const selectedService =
        SERVICE_OPTIONS.find((s) => s.value === formData.serviceType) ||
        SERVICE_OPTIONS[0];

      pushCroEvent('generate_lead', {
        offer_id: selectedService.offerId,
        routing_queue: payload.routingQueue,
        county: payload.county || 'england',
      });

      setSubmissionResult(payload);
    } catch {
      setSubmitError(
        'Network error while submitting your enquiry. Please try again or call 01242 555 014.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    idempotencyKeyRef.current = `cst-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    setSubmissionResult(null);
    setErrors({});
    setSubmitError('');
    setFormData((prev) => ({
      ...prev,
      projectNotes: '',
      ukGdprConsent: false,
      pecrMarketingOptIn: false,
      website_url: '',
    }));
  };

  if (submissionResult) {
    return <ThankYouView submission={submissionResult} onReset={handleReset} />;
  }

  return (
    <div id="survey-form" className="border-2 border-[#1E293B] bg-white p-6 sm:p-8">
      <div className="border-b-2 border-[#1E293B] pb-4">
        <p className="spec-code text-xs font-extrabold text-[#047857]">
          DIRECT CHELTENHAM ENGINEERING DESK
        </p>
        <h2 className="mt-1 text-2xl font-black text-[#1E293B]">
          Book Your MCS Heat Loss Survey or Breakdown Visit
        </h2>
        <p className="mt-1.5 text-sm text-[#334155]">
          Only essential fields required. Enquiries route straight to our in-house engineers, never third-party lead aggregators.
        </p>
      </div>

      {submitError ? (
        <div
          role="alert"
          className="mt-4 border-2 border-[#9A3412] bg-orange-50 p-4 text-sm font-bold text-[#9A3412]"
        >
          {submitError}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {/* Honeypot anti-bot field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="uk-website-url">Leave this field empty</label>
          <input
            id="uk-website-url"
            name="website_url"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website_url}
            onChange={(e) => updateField('website_url', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="uk-lead-name" className="block text-sm font-extrabold text-[#1E293B]">
              Full Name <span className="text-[#C2410C]">*</span>
            </label>
            <input
              id="uk-lead-name"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              value={formData.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'uk-err-name' : undefined}
              placeholder="e.g. Eleanor Davies"
              className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3.5 text-base text-[#1E293B]"
            />
            {errors.fullName ? (
              <p id="uk-err-name" role="alert" className="mt-1 text-xs font-bold text-[#9A3412]">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="uk-lead-postcode" className="block text-sm font-extrabold text-[#1E293B]">
              UK Postcode <span className="text-[#C2410C]">*</span>
            </label>
            <input
              id="uk-lead-postcode"
              name="postcode"
              type="text"
              required
              autoComplete="postal-code"
              value={formData.postcode}
              onChange={(e) => updateField('postcode', e.target.value)}
              aria-invalid={Boolean(errors.postcode)}
              aria-describedby={errors.postcode ? 'uk-err-pc' : undefined}
              placeholder="e.g. GL53 8AB"
              className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3.5 text-base font-bold text-[#1E293B] uppercase placeholder:normal-case placeholder:font-normal"
            />
            {errors.postcode ? (
              <p id="uk-err-pc" role="alert" className="mt-1 text-xs font-bold text-[#9A3412]">
                {errors.postcode}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="uk-lead-phone" className="block text-sm font-extrabold text-[#1E293B]">
              UK Telephone Number <span className="text-[#C2410C]">*</span>
            </label>
            <input
              id="uk-lead-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={formData.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'uk-err-phone' : undefined}
              placeholder="e.g. 07700 900123"
              className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3.5 text-base text-[#1E293B] tabular-nums"
            />
            {errors.phone ? (
              <p id="uk-err-phone" role="alert" className="mt-1 text-xs font-bold text-[#9A3412]">
                {errors.phone}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="uk-lead-email" className="block text-sm font-extrabold text-[#1E293B]">
              Email Address <span className="text-[#C2410C]">*</span>
            </label>
            <input
              id="uk-lead-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              onChange={(e) => updateField('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'uk-err-email' : undefined}
              placeholder="e.g. homeowner@example-demo.co.uk"
              className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3.5 text-base text-[#1E293B]"
            />
            {errors.email ? (
              <p id="uk-err-email" role="alert" className="mt-1 text-xs font-bold text-[#9A3412]">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="uk-lead-service" className="block text-sm font-extrabold text-[#1E293B]">
              Engineering Requirement <span className="text-[#C2410C]">*</span>
            </label>
            <select
              id="uk-lead-service"
              name="serviceType"
              value={formData.serviceType}
              onChange={(e) => updateField('serviceType', e.target.value)}
              className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3 text-sm font-semibold text-[#1E293B]"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="uk-lead-fuel" className="block text-sm font-extrabold text-[#1E293B]">
              Existing Heating System
            </label>
            <select
              id="uk-lead-fuel"
              name="currentFuel"
              value={formData.currentFuel}
              onChange={(e) => updateField('currentFuel', e.target.value)}
              className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3 text-sm font-semibold text-[#1E293B]"
            >
              <option value="gas">Mains Gas Boiler</option>
              <option value="oil">Kerosene / Oil Boiler</option>
              <option value="lpg">Bulk LPG Boiler</option>
              <option value="electric">Direct Electric / Storage</option>
              <option value="existing-hp">Existing Heat Pump (Service / Fault)</option>
            </select>
          </div>
        </div>

        {formData.estimatedKw ? (
          <p className="spec-code border-l-4 border-[#047857] bg-slate-50 px-4 py-2.5 text-xs font-bold text-[#1E293B]">
            ATTACHED ESTIMATOR SPEC [DEMO]: {formData.estimatedKw} kW · {formData.propertyType}
          </p>
        ) : null}

        <div>
          <label htmlFor="uk-lead-notes" className="block text-sm font-extrabold text-[#1E293B]">
            Property Details or Fault Code (Optional)
          </label>
          <textarea
            id="uk-lead-notes"
            name="projectNotes"
            rows={3}
            value={formData.projectNotes}
            onChange={(e) => updateField('projectNotes', e.target.value)}
            placeholder="Share approximate house age, listed-building status, or any active breakdown fault code."
            className="mt-1.5 w-full border-2 border-[#1E293B] bg-white p-3.5 text-sm text-[#1E293B]"
          />
        </div>

        {/* UK GDPR & PECR Reg. 22 Unchecked Consent Checkboxes */}
        <div className="space-y-3 border-t-2 border-slate-200 pt-4">
          <label htmlFor="uk-lead-gdpr" className="flex items-start gap-3">
            <input
              id="uk-lead-gdpr"
              name="ukGdprConsent"
              type="checkbox"
              checked={formData.ukGdprConsent}
              onChange={(e) => updateField('ukGdprConsent', e.target.checked)}
              aria-invalid={Boolean(errors.ukGdprConsent)}
              aria-describedby={errors.ukGdprConsent ? 'uk-err-gdpr' : undefined}
              className="mt-1 h-5 w-5 shrink-0 accent-[#047857]"
            />
            <span className="text-xs leading-relaxed text-[#1E293B]">
              <strong>Required:</strong> I acknowledge that Cotswold &amp; Severn Thermal Ltd [DEMO] will process my details to respond to this survey or breakdown request under the{' '}
              <Link
                href="/privacy"
                className="font-bold text-[#047857] underline underline-offset-2"
              >
                Privacy &amp; Cookie Policy
              </Link>{' '}
              (UK GDPR &amp; Data Protection Act 2018). I can withdraw consent or request erasure at any time.
            </span>
          </label>
          {errors.ukGdprConsent ? (
            <p id="uk-err-gdpr" role="alert" className="text-xs font-bold text-[#9A3412]">
              {errors.ukGdprConsent}
            </p>
          ) : null}

          <label htmlFor="uk-lead-marketing" className="flex items-start gap-3">
            <input
              id="uk-lead-marketing"
              name="pecrMarketingOptIn"
              type="checkbox"
              checked={formData.pecrMarketingOptIn}
              onChange={(e) => updateField('pecrMarketingOptIn', e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-[#047857]"
            />
            <span className="text-xs leading-relaxed text-[#334155]">
              <strong>Optional:</strong> Email me Ofgem BUS grant updates and annual winter heat pump servicing reminders. Opt out with one click anytime (UK PECR Reg. 22).
            </span>
          </label>
        </div>

        <div>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[56px] w-full items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-6 text-base font-extrabold text-white transition-colors hover:border-[#9A3412] hover:bg-[#9A3412] disabled:border-slate-400 disabled:bg-slate-400"
          >
            {submitting ? 'Routing to Cheltenham Desk...' : 'Request Heat Loss Survey & Fixed Quote'}
          </button>
          <p className="mt-2 text-xs font-medium text-[#334155]">
            No obligation · Direct engineer callback within 2 working hours [DEMO SLA] · £7,500 BUS voucher checked upfront.
          </p>
        </div>
      </form>
    </div>
  );
}
