// Backend selection. The app talks to a pluggable backend so it is not locked
// to any single provider. Choose the backend at build time via env:
//   VITE_BACKEND = 'base44' (default) | 'supabase'
// SITE_ID scopes content to one site/tenant (single-tenant = 'default';
// multi-tenant deployments resolve it from the hostname — see resolveSiteId()).

export const BACKEND = import.meta.env.VITE_BACKEND || 'base44';
export const isSupabase = BACKEND === 'supabase';
export const isBase44 = !isSupabase;

const ENV_SITE_ID = import.meta.env.VITE_SITE_ID || 'default';

/**
 * The active site/tenant id. For a single-tenant deployment this is the env
 * value. For a multi-tenant SaaS, the leftmost subdomain becomes the site id
 * (e.g. "ali.brand.com" -> "ali"); the marketing/root host falls back to env.
 */
export function resolveSiteId() {
  if (typeof window === 'undefined') return ENV_SITE_ID;
  if (import.meta.env.VITE_MULTITENANT !== 'true') return ENV_SITE_ID;
  const host = window.location.hostname;
  const parts = host.split('.');
  // ignore localhost and bare apex/2-part domains
  const reserved = new Set(['www', 'app', 'admin']);
  if (parts.length >= 3 && !reserved.has(parts[0])) return parts[0];
  return ENV_SITE_ID;
}

export const SITE_ID = resolveSiteId();
