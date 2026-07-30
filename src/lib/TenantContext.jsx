import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { IS_MULTITENANT, IS_ROOT_HOST, TENANT_SLUG, CUSTOM_DOMAIN, setActiveSiteId } from '@/lib/backend/config';
import { backend } from '@/lib/backend';

const TenantContext = createContext(null);

/**
 * Resolves the current tenant from the hostname (multi-tenant mode only):
 *   subdomain  ali.brand.com  -> site by slug
 *   custom     johndoe.com    -> site by custom_domain
 * Status: 'single' | 'root' | 'loading' | 'found' | 'missing'.
 */
export function TenantProvider({ children }) {
  const [state, setState] = useState(() => {
    if (!IS_MULTITENANT) return { status: 'single', site: null };
    if (IS_ROOT_HOST) return { status: 'root', site: null };
    return { status: 'loading', site: null };
  });

  const load = useCallback(async () => {
    let site = null;
    if (TENANT_SLUG) site = await backend.sites.getBySlug(TENANT_SLUG).catch(() => null);
    else if (CUSTOM_DOMAIN) site = await backend.sites.getByCustomDomain(CUSTOM_DOMAIN).catch(() => null);
    if (site?.slug) setActiveSiteId(site.slug); // scope all content to this tenant
    setState(site ? { status: 'found', site } : { status: 'missing', site: null });
  }, []);

  useEffect(() => {
    if (state.status === 'loading') load();
  }, [state.status, load]);

  const value = {
    ...state,
    slug: state.site?.slug || TENANT_SLUG,
    customDomain: CUSTOM_DOMAIN,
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
