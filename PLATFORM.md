# Dynamic Portfolio Platform + Admin CMS

The portfolio is now a **database-driven** site with a built-in **admin panel (CMS)**
and a **switchable theme system**. All personal content lives in Base44 entities and is
edited from `/admin` — nothing is hard-coded. Every section **hides itself when empty**,
so a fresh install shows a clean, minimal page until you add content.

## What was built

- **Data model** — 10 Base44 entities in `base44/entities/`: `Profile`, `Stat`,
  `ExpertiseGroup`, `Research`, `Experience`, `Project`, `Education`, `Certification`,
  `Contact`, `SiteSettings`. Bilingual text fields carry `_en` / `_ar` values; list
  entities carry an `order` field for reordering.
- **Public site** (`/`) — Hero → About → Expertise → Research → Experience → Projects →
  Education → Certifications → Contact → Footer. Each section reads from its entity and
  is hidden when it has no content. Full EN / ع toggle with LTR ⇄ RTL, floating WhatsApp
  button, and the animated federated-network hero.
- **Admin panel** (`/admin`) — sidebar CMS with add / edit / delete / **drag-to-reorder**
  for every list, side-by-side English/Arabic inputs, tag chips, an **Appearance** theme
  picker, and a one-click **"Import my content"** to seed the original portfolio data.
- **Themes** — 10 presets (7 dark, 3 light) driven entirely by CSS variables
  (`--bg, --panel, --border, --text, --muted, --accent, --accent2`). See `src/lib/themes.js`.
  Switching a theme restyles the whole site instantly (no rebuild). Theme + language
  persist in `localStorage` and default from `SiteSettings`.

## Pluggable backend (own your data)

The app talks to a **backend abstraction** (`src/lib/backend/`) instead of any one
provider, chosen by `VITE_BACKEND`:

- `base44` (default) — the hosted Base44 backend.
- `supabase` — Postgres + Auth + Storage you control, self-hostable with no
  monthly platform fee. See **[SUPABASE.md](SUPABASE.md)** for the full setup.

Content is scoped by `site_id`, so the same codebase runs as a single personal
site or, later, a multi-tenant SaaS (subdomain per customer).

## One-time Base44 dashboard setup

The code syncs the entity **schemas** to Base44, but a few settings are configured in the
Base44 dashboard (they control data access, which the repo does not own):

1. **Make content publicly readable.** For each entity above, set read access to
   **public / anyone** and write access to **admins only**. This lets anonymous visitors
   load the site while keeping editing locked down.
2. **Give yourself the `admin` role.** The admin panel requires a signed-in Base44 user
   whose `role` is `admin` (see `base44/entities/User.jsonc`). Set your user's role to
   `admin` in the dashboard. Non-admins who reach `/admin` get an "unauthorized" screen.
3. **Keep the app public** so the portfolio is reachable without login. Only `/admin`
   requires authentication (via Base44 sign-in).

## Filling in content

1. Sign in at `/admin`.
2. Optional: on the Dashboard, click **Import my content** once to load the original
   bio, experience, projects, research, education and certifications as an editable
   starting point (source lives in `src/lib/seed.js`). Or start blank.
3. Edit any section from the sidebar. Changes save to the database and appear on the
   live site immediately.
4. Pick a theme under **Appearance**; set default language and site title under
   **Site settings**.

## Key files

- `src/lib/themes.js` / `src/lib/ThemeContext.jsx` — theme presets + provider.
- `src/lib/entities.js` — react-query read hooks + CRUD/reorder mutations over the SDK.
- `src/lib/collections.js` — declarative field config that drives the admin forms.
- `src/lib/seed.js` — the owner's original content mapped to entity shape.
- `src/components/admin/` — the CMS (layout, auth gate, editors, appearance, dashboard).
- `src/components/sections/` — public sections (each hides when empty).
