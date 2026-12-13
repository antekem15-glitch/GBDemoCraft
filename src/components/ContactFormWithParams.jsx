'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import LeadCaptureForm from '@/components/LeadCaptureForm';

export default function ContactFormWithParams() {
  const searchParams = useSearchParams();

  return (
    <LeadCaptureForm
      initialPostcode={searchParams.get('postcode') || ''}
      initialFuel={searchParams.get('fuel') || 'gas'}
      initialService={searchParams.get('service') || 'air-source-heat-pump'}
      initialProperty={searchParams.get('property') || 'semi-detached'}
      initialKw={searchParams.get('kw') || ''}
    />
  );
}
