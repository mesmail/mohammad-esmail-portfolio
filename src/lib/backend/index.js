// The app's single backend: Supabase. Everything talks to `backend` from here.
import { supabaseBackend } from './supabaseBackend';

export const backend = supabaseBackend;
export {
  SITE_ID, getSiteId, setActiveSiteId,
  IS_MULTITENANT, TENANT_SLUG, CUSTOM_DOMAIN, IS_ROOT_HOST, ROOT_DOMAIN, tenantUrl,
} from './config';
