# AGENTS.md

## Project Context

A self-hosted, bilingual (EN/AR, RTL) portfolio platform with an admin CMS,
switchable themes, and an optional multi-tenant SaaS mode. Treat it as
user-owned application code; keep changes focused and preserve existing
conventions.

Stack: **React + Vite + Tailwind CSS + shadcn/ui**, with **Supabase**
(Postgres + Auth + Storage) as the backend. There is no proprietary platform
dependency.

Start with `README.md` for setup, `SUPABASE.md` for backend/self-host/SaaS
details, and `PLATFORM.md` for the architecture overview.

## Key Files

- `src/` — frontend application source.
- `src/lib/backend/` — the Supabase backend (data, storage, auth, tenancy, billing).
- `src/lib/entities.js` — react-query hooks over the backend.
- `src/lib/collections.js` — declarative config that drives the admin forms.
- `src/components/admin/` — the CMS.
- `supabase/schema.sql` — database schema (tables + RLS + storage).
- `supabase/functions/` — Deno edge functions for Stripe billing.
- `.env.local` — local-only environment values; never commit secrets.

## Working Notes

- `npm run dev` for local development; `npm run build` for a production build.
- Run `npm run lint` and `npm run typecheck` before finishing code changes.
- All colors come from CSS theme variables (see `src/lib/themes.js`) — never
  hardcode colors; use the Tailwind semantic classes (`bg-ink`, `text-aqua`, …).
- Content is scoped by `site_id` (multi-tenant ready). Read the active id with
  `getSiteId()` from `src/lib/backend`.
