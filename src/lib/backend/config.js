// Backend selection. The app talks to a pluggable backend so it is not locked
// to any single provider. Choose the backend at build time via env:
//   VITE_BACKEND = 'base44' (default) | 'supabase'
// SITE_ID scopes content to one site/tenant. For a single-tenant deployment it
// comes from env; for a multi-tenant SaaS the leftmost subdomain is the tenant.

export const BACKEND = import.meta.env.VITE_BACKEND || 'base44';
export const isSupabase = BACKEND === 'supabase';
export const isBase44 = !isSupabase;

export const IS_MULTITENANT = import.meta.env.VITE_MULTITENANT === 'true';

const ENV_SITE_ID = import.meta.env.VITE_SITE_ID || 'default';
const RESERVED_SUBDOMAINS = new Set(['www', 'app', 'admin', 'api']);

/**
 * The tenant slug taken from the hostname, or null when we're on the root
 * marketing host (apex, www, app, localhost, or a bare 2-part domain).
 * Only meaningful when IS_MULTITENANT.
 */
export function resolveTenantSlug() {
  if (typeof window === 'undefined') return null;
  const host = window.location.hostname;
  if (host === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(host)) return null;
  const parts = host.split('.');
  if (parts.length >= 3 && !RESERVED_SUBDOMAINS.has(parts[0])) return parts[0];
  return null;
}

export const TENANT_SLUG = IS_MULTITENANT ? resolveTenantSlug() : null;

/** True when multi-tenant and we're on the root marketing host (no tenant). */
export const IS_ROOT_HOST = IS_MULTITENANT && !TENANT_SLUG;

/** The active site/tenant id used to scope content. */
export const SITE_ID = IS_MULTITENANT ? (TENANT_SLUG || ENV_SITE_ID) : ENV_SITE_ID;

/** Base domain for building tenant URLs (e.g. "brand.com"). */
export const ROOT_DOMAIN = import.meta.env.VITE_ROOT_DOMAIN || '';

/** Build the public URL for a tenant slug. */
export function tenantUrl(slug) {
  if (ROOT_DOMAIN) return `https://${slug}.${ROOT_DOMAIN}`;
  if (typeof window !== 'undefined') return `${window.location.protocol}//${slug}.${window.location.host}`;
  return `/`;
}
