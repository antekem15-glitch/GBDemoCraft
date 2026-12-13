-- Supabase Postgres Durable Lead Queue Schema (England & Wales UK GDPR Deployment)
-- Apply before setting SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in server env.

create table if not exists public.uk_lead_submissions (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  idempotency_key text unique,
  routing_queue text not null check (
    routing_queue in (
      'EMERGENCY_DISPATCH',
      'BUS_GRANT_DESK',
      'SOLAR_BATTERY_DESK',
      'HYDRONIC_ENGINEERING'
    )
  ),
  priority text not null check (priority in ('urgent', 'high', 'standard')),
  full_name text not null,
  email text not null,
  phone text not null,
  postcode text not null,
  county text,
  service_type text not null,
  property_type text,
  current_fuel text,
  estimated_kw numeric(4,1),
  project_notes text,
  uk_gdpr_consent boolean not null default false,
  pecr_marketing_opt_in boolean not null default false,
  consent_timestamp timestamptz not null default now(),
  crm_sync_status text not null default 'queued',
  created_at timestamptz not null default now()
);

alter table public.uk_lead_submissions enable row level security;

-- Block direct client access; Next.js server route handler writes using service_role key.
drop policy if exists "deny_public_uk_leads" on public.uk_lead_submissions;
create policy "deny_public_uk_leads"
  on public.uk_lead_submissions
  for all
  to anon, authenticated
  using (false)
  with check (false);
