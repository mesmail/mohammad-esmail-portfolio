// Selects the active backend based on VITE_BACKEND. The rest of the app imports
// `backend` from here and never talks to a specific provider directly.
import { BACKEND, isSupabase } from './config';
import { base44Backend } from './base44Backend';
import { supabaseBackend } from './supabaseBackend';
import { previewBackend } from './previewBackend';

export const backend =
  BACKEND === 'preview' ? previewBackend : isSupabase ? supabaseBackend : base44Backend;
export {
  BACKEND, isSupabase, isBase44, SITE_ID, getSiteId, setActiveSiteId,
  IS_MULTITENANT, TENANT_SLUG, CUSTOM_DOMAIN, IS_ROOT_HOST, ROOT_DOMAIN, tenantUrl,
} from './config';
