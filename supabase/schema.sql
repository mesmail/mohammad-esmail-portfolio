-- Portfolio platform — Supabase schema.
-- Run this in the Supabase SQL editor (or `supabase db` migration) once.
--
-- All content lives in one table, scoped by site_id (tenant). The app stores
-- each record's fields in a JSONB `data` column, which keeps the schema tiny
-- and makes the platform multi-tenant ready.

create extension if not exists "pgcrypto";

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

-- ---------------------------------------------------------------------------
-- Row Level Security
-- Public site content is world-readable; only the authenticated owner of a row
-- can create/update/delete it.
-- ---------------------------------------------------------------------------
alter table public.records enable row level security;

drop policy if exists "records public read" on public.records;
create policy "records public read"
  on public.records for select
  using (true);

drop policy if exists "records owner insert" on public.records;
create policy "records owner insert"
  on public.records for insert to authenticated
  with check (owner = auth.uid());

drop policy if exists "records owner update" on public.records;
create policy "records owner update"
  on public.records for update to authenticated
  using (owner = auth.uid())
  with check (owner = auth.uid());

drop policy if exists "records owner delete" on public.records;
create policy "records owner delete"
  on public.records for delete to authenticated
  using (owner = auth.uid());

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
create policy "media public read"
  on storage.objects for select
  using (bucket_id = 'media');

drop policy if exists "media authenticated upload" on storage.objects;
create policy "media authenticated upload"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'media');
