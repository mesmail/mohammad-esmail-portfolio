// Backend selection. The app talks to a pluggable backend so it is not locked
// to any single provider. Choose the backend at build time via env:
//   VITE_BACKEND = 'base44' (default) | 'supabase'
// SITE_ID scopes content to one site/tenant. For a single-tenant deployment it
// comes from env; for a multi-tenant SaaS it is resolved from the hostname
// (subdomain of VITE_ROOT_DOMAIN, or a customer's custom domain).

export const BACKEND = import.meta.env.VITE_BACKEND || 'base44';
export const isSupabase = BACKEND === 'supabase';
export const isPreview = BACKEND === 'preview';
// Base44 is the backend only when neither Supabase nor the static preview
// backend is selected. In preview mode the app is fully self-hosted and makes
// no backend/auth calls.
export const isBase44 = !isSupabase && !isPreview;

export const IS_MULTITENANT = import.meta.env.VITE_MULTITENANT === 'true';
export const ROOT_DOMAIN = import.meta.env.VITE_ROOT_DOMAIN || '';

const ENV_SITE_ID = import.meta.env.VITE_SITE_ID || 'default';
const RESERVED_SUBDOMAINS = new Set(['www', 'app', 'admin', 'api']);

function hostname() {
  return typeof window === 'undefined' ? '' : window.location.hostname;
}

/**
 * Classify the current hostname (multi-tenant only):
 *   { kind: 'root' }                       — marketing host (apex/www/localhost)
 *   { kind: 'subdomain', slug }            — ali.brand.com
 *   { kind: 'custom', domain }             — johndoe.com (resolve by DB lookup)
 */
export function classifyHost() {
  const host = hostname();
  if (!host || host === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(host)) return { kind: 'root' };

  if (ROOT_DOMAIN) {
    if (host === ROOT_DOMAIN || host === `www.${ROOT_DOMAIN}`) return { kind: 'root' };
    if (host.endsWith(`.${ROOT_DOMAIN}`)) {
      const label = host.slice(0, -(ROOT_DOMAIN.length + 1)).split('.')[0];
      if (RESERVED_SUBDOMAINS.has(label)) return { kind: 'root' };
      return { kind: 'subdomain', slug: label };
    }
    // A different registrable domain pointed at us → customer custom domain.
    return { kind: 'custom', domain: host };
  }

  // No ROOT_DOMAIN configured: fall back to the 3+ label subdomain heuristic.
  const parts = host.split('.');
  if (parts.length >= 3 && !RESERVED_SUBDOMAINS.has(parts[0])) return { kind: 'subdomain', slug: parts[0] };
  return { kind: 'root' };
}

const HOST = IS_MULTITENANT ? classifyHost() : { kind: 'single' };

export const TENANT_SLUG = HOST.kind === 'subdomain' ? HOST.slug : null;
export const CUSTOM_DOMAIN = HOST.kind === 'custom' ? HOST.domain : null;
export const IS_ROOT_HOST = HOST.kind === 'root';

// The active site id used to scope content. Known immediately for subdomains and
// single-tenant; for custom domains it is set after an async lookup (setActiveSiteId).
let _activeSiteId = IS_MULTITENANT ? (TENANT_SLUG || ENV_SITE_ID) : ENV_SITE_ID;
export function getSiteId() { return _activeSiteId; }
export function setActiveSiteId(id) { if (id) _activeSiteId = id; }

// Back-compat constant (initial value; prefer getSiteId() for live reads).
export const SITE_ID = _activeSiteId;

/** Build the public URL for a tenant slug on the root domain. */
export function tenantUrl(slug) {
  if (ROOT_DOMAIN) return `https://${slug}.${ROOT_DOMAIN}`;
  if (typeof window !== 'undefined') return `${window.location.protocol}//${slug}.${window.location.host}`;
  return `/`;
}
