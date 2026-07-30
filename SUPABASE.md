# Self-hosting on Supabase (own your data, no Base44 fee)

The app now talks to a **pluggable backend** (`src/lib/backend/`). It ships with
two providers, chosen by the `VITE_BACKEND` env var:

- `base44` (default) — the original Base44 backend.
- `supabase` — Postgres + Auth + Storage you control (self-hosted or Supabase cloud).

Switching backends needs **no code changes** — only env + a one-time SQL setup.

> Status: this is **phase 1** of the migration — content data, image upload, and
> admin auth run on Supabase. Multi-tenant subdomains and Stripe billing are
> later phases built on this same foundation.

## 1. Create the database

1. Create a Supabase project (cloud) — or run Supabase locally/self-hosted via Docker.
2. Open the **SQL editor** and run [`supabase/schema.sql`](supabase/schema.sql).
   It creates the `records` table (with Row-Level Security) and a public `media`
   storage bucket for images.

## 2. Create your admin user

1. In **Authentication → Users**, add a user (your email + a password).
2. Recommended for a personal site: **disable public sign-ups**
   (Authentication → Providers → Email → turn off "Enable sign-ups"), so only you
   can log in.

## 3. Configure env

Copy `.env.example` to `.env.local` and set:

```bash
VITE_BACKEND=supabase
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
VITE_ADMIN_EMAILS=you@example.com   # who may access /admin
```

## 4. Build & deploy to your server

```bash
npm install
npm run build      # outputs static files to dist/
```

Serve `dist/` from your server (Nginx/Caddy/any static host) on your domain
(`mohammadesmail.com`). It's a static SPA — make sure unknown routes fall back to
`index.html` so `/admin` works. Example (Caddy):

```
mohammadesmail.com {
  root * /var/www/portfolio/dist
  try_files {path} /index.html
  file_server
}
```

## 5. Use it

- Visit `/admin`, sign in with your Supabase user, and edit content — or click
  **Import my content** on the dashboard to seed the original portfolio.
- Everything writes to your Supabase database; images upload to your `media` bucket.

## How auth/roles work here

- Sign-in is email/password (Supabase Auth).
- A user is treated as **admin** if their `role` metadata is `admin`, or if their
  email is in `VITE_ADMIN_EMAILS`. If `VITE_ADMIN_EMAILS` is empty, any
  authenticated user is admin (fine when sign-ups are disabled).
- The public site reads content anonymously (RLS allows public `select`); only the
  row **owner** can write (RLS enforces `owner = auth.uid()`).

## Running the multi-tenant SaaS

The SaaS build serves many customers from one deployment, each on their own
subdomain (`ali.brand.com`). It's the **same codebase** — just different env.

Setup:

1. Run the same `supabase/schema.sql` (it includes the `sites` table + tenant
   isolation policies).
2. Point **wildcard DNS** `*.brand.com` (and `brand.com`) at the app, with a
   wildcard TLS cert.
3. Env:
   ```bash
   VITE_BACKEND=supabase
   VITE_MULTITENANT=true
   VITE_ROOT_DOMAIN=brand.com
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
   # leave VITE_ADMIN_EMAILS EMPTY — each signed-up user is admin of their own site
   ```
4. Serve `dist/` with SPA fallback to `index.html` (same as above).

How it behaves:

- **`brand.com`** (root) → marketing **Landing** + **/get-started** onboarding
  (sign up, pick a subdomain slug, a `sites` row is created and owned by the user).
- **`ali.brand.com`** → renders site "ali" (content scoped to `site_id = 'ali'`).
  `/admin` on that subdomain lets **only the owner** edit; a new owner can claim an
  unused subdomain from `/admin`.
- **Isolation** is enforced in the database: RLS allows writes only when the
  signed-in user owns the site whose `slug` equals the row's `site_id`.

## Billing (Stripe subscriptions)

Billing runs on **Supabase Edge Functions** (in `supabase/functions/`) — a static
SPA can't hold Stripe secrets or receive webhooks.

1. In **Stripe**, create a Product + recurring **Price** for the Pro plan; copy the
   price id (`price_...`).
2. Set the function secrets:
   ```bash
   supabase secrets set \
     STRIPE_SECRET_KEY=sk_live_... \
     STRIPE_PRICE_PRO=price_... \
     STRIPE_WEBHOOK_SECRET=whsec_... \
     APP_ROOT_DOMAIN=brand.com
   # SUPABASE_URL / SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY are provided
   # automatically to deployed functions.
   ```
3. Deploy:
   ```bash
   supabase functions deploy stripe-checkout
   supabase functions deploy stripe-portal
   supabase functions deploy stripe-webhook --no-verify-jwt
   ```
4. In **Stripe → Developers → Webhooks**, add an endpoint pointing at the deployed
   `stripe-webhook` URL, subscribing to `customer.subscription.*`. Put its signing
   secret in `STRIPE_WEBHOOK_SECRET`.

How it works:

- `/admin/billing` shows the site's plan. **Upgrade** calls `stripe-checkout`
  (Stripe Checkout); **Manage billing** calls `stripe-portal` (Stripe Billing Portal).
  Both verify the caller owns the site.
- The **webhook** updates `sites.plan` / `sites.status` / `current_period_end` when a
  subscription changes — this is the source of truth for a site's plan.
- Free plan shows a small "Made with …" badge on the public footer; Pro removes it.
  Add further gating by reading `sites.plan` wherever you need it.

## Custom domains

A Pro customer can map their own domain (`johndoe.com`) to their site.

- In `/admin/billing` (Pro only) they enter the domain; it's saved to
  `sites.custom_domain` (unique).
- On load, the app resolves the tenant by hostname: a subdomain of
  `VITE_ROOT_DOMAIN` → site by `slug`; any other domain → site by `custom_domain`.
  Content is then scoped to that tenant automatically.

The remaining piece is **infrastructure on your host** (not app code): accept the
customer's domain and terminate TLS for it. Easiest is a reverse proxy that issues
certificates on demand — e.g. **Caddy on-demand TLS**:

```
{
  on_demand_tls { ask https://your-validator.example/check }
}
:443 {
  tls { on_demand }
  root * /var/www/portfolio/dist
  try_files {path} /index.html
  file_server
}
```

The `ask` endpoint should return 200 only for domains present in
`sites.custom_domain` (a tiny function/query), so certs are issued only for real
customer domains. Customers point their domain at your server (A record) or via
CNAME to your app host.
