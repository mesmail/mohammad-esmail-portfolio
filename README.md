# Portfolio Platform

A self-hosted, bilingual (English / العربية, RTL) **portfolio platform** with a
built-in admin CMS, switchable themes, and an optional multi-tenant SaaS mode
(subdomain per customer + Stripe subscriptions + custom domains).

Fully owned and open-stack — **React + Vite + Tailwind + Supabase** — with no
proprietary platform dependency. Host it anywhere.

## Quick start (local)

```bash
npm install
cp .env.example .env.local   # fill in your Supabase URL + anon key
npm run dev
```

Then run the database schema once (see below) and sign in at `/admin`.

## Backend: Supabase

Content, auth, and image storage run on **Supabase** (Postgres + RLS + Auth +
Storage) that you own. One-time setup:

1. Create a Supabase project.
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the SQL editor.
3. Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_ADMIN_EMAILS` in
   `.env.local`.

Full self-host, multi-tenant, and Stripe billing instructions are in
**[SUPABASE.md](SUPABASE.md)**. An architecture overview is in
**[PLATFORM.md](PLATFORM.md)**.

## Scripts

```bash
npm run dev        # local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
npm run lint       # eslint
npm run typecheck  # tsc (checkJs)
```

## Deploy

`npm run build` outputs a static SPA to `dist/`. Serve it from any static host
(Nginx, Caddy, …) on your domain, with unknown routes falling back to
`index.html` so client-side routing (`/admin`, tenant subdomains) works. See
[SUPABASE.md](SUPABASE.md) for server config examples.
