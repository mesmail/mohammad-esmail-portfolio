-- Portfolio platform — Supabase schema.
-- Run this in the Supabase SQL editor (or `supabase db` migration) once.
-- Safe to re-run (idempotent).
--
-- Model:
--   sites    — one row per tenant/site (personal site = a single 'default' row;
--              SaaS = one row per customer, keyed by subdomain slug).
--   records  — all content, scoped by site_id (= sites.slug). Fields live in a
--              JSONB `data` column, which keeps the schema tiny and multi-tenant.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- sites (tenants)
-- ---------------------------------------------------------------------------
create table if not exists public.sites (
  id             uuid primary key default gen_random_uuid(),
  slug           text unique not null,
  owner          uuid references auth.users (id) on delete cascade,
  brand_name     text,
  default_theme  text default 'aqua',
  default_lang   text default 'en',
  plan           text default 'free',
  status         text default 'active',
  stripe_customer_id      text,
  stripe_subscription_id  text,
  current_period_end      timestamptz,
  created_at     timestamptz not null default now()
);

-- If the sites table already existed, add the Stripe columns.
alter table public.sites add column if not exists stripe_customer_id text;
alter table public.sites add column if not exists stripe_subscription_id text;
alter table public.sites add column if not exists current_period_end timestamptz;

-- Custom domain (Pro): map a customer's own domain to their site.
alter table public.sites add column if not exists custom_domain text;
create unique index if not exists sites_custom_domain_key
  on public.sites (custom_domain) where custom_domain is not null;

alter table public.sites enable row level security;

-- Anyone can resolve a site + its branding (needed to render the public page).
drop policy if exists "sites public read" on public.sites;
create policy "sites public read" on public.sites for select using (true);

-- A signed-in user may claim a site (become its owner) and manage their own.
drop policy if exists "sites owner insert" on public.sites;
create policy "sites owner insert" on public.sites for insert to authenticated
  with check (owner = auth.uid());

drop policy if exists "sites owner update" on public.sites;
create policy "sites owner update" on public.sites for update to authenticated
  using (owner = auth.uid()) with check (owner = auth.uid());

drop policy if exists "sites owner delete" on public.sites;
create policy "sites owner delete" on public.sites for delete to authenticated
  using (owner = auth.uid());

-- ---------------------------------------------------------------------------
-- records (content)
-- ---------------------------------------------------------------------------
create table if not exists public.records (
  id          uuid primary key default gen_random_uuid(),
  site_id     text not null default 'default',
  entity      text not null,
  "order"     integer not null default 0,
  data        jsonb not null default '{}'::jsonb,
  owner       uuid references auth.users (id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists records_site_entity_idx
  on public.records (site_id, entity, "order");

alter table public.records enable row level security;

-- Public site content is world-readable.
drop policy if exists "records public read" on public.records;
create policy "records public read" on public.records for select using (true);

-- Writes are allowed only to the OWNER OF THE SITE the row belongs to. This is
-- what isolates tenants: a user can only edit content on a site they own.
drop policy if exists "records owner insert" on public.records;      -- (legacy name)
drop policy if exists "records site-owner insert" on public.records;
create policy "records site-owner insert" on public.records for insert to authenticated
  with check (exists (select 1 from public.sites s where s.slug = site_id and s.owner = auth.uid()));

drop policy if exists "records owner update" on public.records;      -- (legacy name)
drop policy if exists "records site-owner update" on public.records;
create policy "records site-owner update" on public.records for update to authenticated
  using (exists (select 1 from public.sites s where s.slug = site_id and s.owner = auth.uid()))
  with check (exists (select 1 from public.sites s where s.slug = site_id and s.owner = auth.uid()));

drop policy if exists "records owner delete" on public.records;      -- (legacy name)
drop policy if exists "records site-owner delete" on public.records;
create policy "records site-owner delete" on public.records for delete to authenticated
  using (exists (select 1 from public.sites s where s.slug = site_id and s.owner = auth.uid()));

-- keep updated_at fresh
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists records_touch_updated_at on public.records;
create trigger records_touch_updated_at
  before update on public.records
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Storage: public "media" bucket for uploaded images.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "media public read" on storage.objects;
create policy "media public read" on storage.objects for select
  using (bucket_id = 'media');

drop policy if exists "media authenticated upload" on storage.objects;
create policy "media authenticated upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'media');

-- ---------------------------------------------------------------------------
-- Single-tenant convenience: if you self-host just your own site, create the
-- 'default' site owned by you (replace the email), then sign in at /admin.
--   insert into public.sites (slug, owner, brand_name)
--   select 'default', id, 'Mohammad Esmail' from auth.users where email = 'you@example.com'
--   on conflict (slug) do nothing;
-- (You can also do this from /admin — it offers to create the site on first run.)
