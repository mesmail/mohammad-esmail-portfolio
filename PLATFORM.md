# Portfolio Platform + Admin CMS — architecture

A **database-driven** portfolio with a built-in **admin panel (CMS)** and a
**switchable theme system**. All content lives in your **Supabase** database and
is edited from `/admin` — nothing is hard-coded. Every section **hides itself
when empty**, so a fresh install shows a clean, minimal page until you add content.

The whole thing is self-hosted and open-stack (React + Vite + Tailwind +
Supabase) — no proprietary platform dependency. Content is scoped by `site_id`,
so the same codebase runs as a single personal site or a multi-tenant SaaS
(subdomain per customer + Stripe subscriptions + custom domains).

## What's built

- **Data model** — content lives in one Supabase `records` table (JSONB `data`,
  scoped by `site_id`), covering: `Profile`, `Stat`, `ExpertiseGroup`, `Research`,
  `Experience`, `Project`, `Education`, `Certification`, `Contact`, `SiteSettings`.
  Bilingual fields carry `_en` / `_ar`; list items carry an `order` field.
- **Public site** (`/`) — Hero → About → Expertise → Research → Experience →
  Projects → Education → Certifications → Contact → Footer. Each section reads from
  the database and hides when empty. Full EN / ع toggle with LTR ⇄ RTL, a visitor
  theme switcher, a floating WhatsApp button, and the animated federated-network hero.
- **Admin panel** (`/admin`) — sidebar CMS with add / edit / delete /
  **drag-to-reorder**, side-by-side English/Arabic inputs, tag chips, image upload,
  an **Appearance** theme picker, a **Billing** page, and one-click
  **"Import my content"** seeding.
- **Themes** — 10 presets (7 dark, 3 light) driven entirely by CSS variables
  (`--bg, --panel, --border, --text, --muted, --accent, --accent2`). Switching a
  theme restyles the whole site instantly. Theme + language persist in
  `localStorage` and default from `SiteSettings`.
- **SaaS mode** — subdomain-per-tenant, database-enforced isolation (RLS on site
  ownership), self-serve onboarding, Stripe subscriptions, and custom domains.

## Backend & setup

See **[SUPABASE.md](SUPABASE.md)** for the full setup: create the Supabase project,
run `supabase/schema.sql`, configure env, and (for the SaaS) deploy the Stripe
edge functions and wildcard DNS.

Auth: sign-in is email/password (Supabase Auth). A user is admin if their metadata
`role` is `admin` or their email is in `VITE_ADMIN_EMAILS` (empty = any
authenticated user, fine for a single-owner site with sign-ups disabled). Public
content is world-readable via RLS; only a site's owner can write.

## Filling in content

1. Sign in at `/admin`.
2. Optional: on the Dashboard, click **Import my content** once to load a starter
   bio, experience, projects, research, education and certifications (source in
   `src/lib/seed.js`). Or start blank.
3. Edit any section from the sidebar — changes save to the database and appear live.
4. Pick a theme under **Appearance**; set default language and site title under
   **Site settings**.

## Key files

- `src/lib/backend/` — the Supabase backend (data, storage, auth, tenancy, billing).
- `src/lib/themes.js` / `src/lib/ThemeContext.jsx` — theme presets + provider.
- `src/lib/entities.js` — react-query read hooks + CRUD/reorder mutations.
- `src/lib/collections.js` — declarative field config that drives the admin forms.
- `src/lib/seed.js` — starter content mapped to entity shape.
- `src/components/admin/` — the CMS (layout, auth gate, editors, appearance, billing, dashboard).
- `src/components/sections/` — public sections (each hides when empty).
- `supabase/schema.sql` + `supabase/functions/` — database schema + Stripe edge functions.
