import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { IS_MULTITENANT, IS_ROOT_HOST, TENANT_SLUG } from '@/lib/backend/config';
import { backend } from '@/lib/backend';

const TenantContext = createContext(null);

/**
 * Resolves the current tenant from the subdomain (multi-tenant mode only).
 * Status:
 *   'single'  — not multi-tenant; the app runs as one site (default behavior).
 *   'root'    — multi-tenant marketing host (no tenant); show landing/onboarding.
 *   'loading' — resolving the subdomain's site.
 *   'found'   — tenant site exists (site provided).
 *   'missing' — subdomain has no site yet.
 */
export function TenantProvider({ children }) {
  const [state, setState] = useState(() => {
    if (!IS_MULTITENANT) return { status: 'single', site: null };
    if (IS_ROOT_HOST) return { status: 'root', site: null };
    return { status: 'loading', site: null };
  });

  const load = useCallback(async () => {
    const site = await backend.sites.getBySlug(TENANT_SLUG).catch(() => null);
    setState(site ? { status: 'found', site } : { status: 'missing', site: null });
  }, []);

  useEffect(() => {
    if (state.status === 'loading') load();
  }, [state.status, load]);

  const value = {
    ...state,
    slug: TENANT_SLUG,
    isMultitenant: IS_MULTITENANT,
    isRoot: IS_ROOT_HOST,
    refresh: load,
  };

  return <TenantContext.Provider value={value}>{children}</TenantContext.Provider>;
}

export function useTenant() {
  const ctx = useContext(TenantContext);
  if (!ctx) throw new Error('useTenant must be used within a TenantProvider');
  return ctx;
}
