// Supabase implementation of the backend interface.
//
// All content lives in one `records` table (see supabase/schema.sql):
//   id | site_id | entity | "order" | data (jsonb) | owner | created_at | updated_at
// Storing the entity fields in a JSONB `data` column keeps the schema tiny and
// makes the app multi-tenant ready (every row is scoped by site_id).

import { requireSupabase } from './supabaseClient';
import { getSiteId } from './config';

const TABLE = 'records';

// Fields the app treats as record metadata rather than content.
const META = new Set(['id', 'order', 'created_date', 'created_at', 'updated_at', 'site_id', 'entity', 'owner']);

function flatten(row) {
  if (!row) return null;
  return { ...(row.data || {}), id: row.id, order: row.order ?? 0, created_date: row.created_at };
}

function splitData(input) {
  const clean = {};
  let order;
  for (const [k, v] of Object.entries(input || {})) {
    if (k === 'order') { order = v; continue; }
    if (META.has(k)) continue;
    clean[k] = v;
  }
  return { clean, order };
}

export const supabaseBackend = {
  key: 'supabase',

  data: {
    async list(entity, sort = 'order', limit = 500) {
      const sb = requireSupabase();
      const ascending = !String(sort).startsWith('-');
      const col = sort === 'order' || sort === '-order' ? 'order' : 'created_at';
      const { data, error } = await sb
        .from(TABLE)
        .select('*')
        .eq('site_id', getSiteId())
        .eq('entity', entity)
        .order(col, { ascending })
        .limit(limit);
      if (error) return [];
      return (data || []).map(flatten);
    },

    async getSingle(entity) {
      const sb = requireSupabase();
      const { data, error } = await sb
        .from(TABLE)
        .select('*')
        .eq('site_id', getSiteId())
        .eq('entity', entity)
        .order('created_at', { ascending: true })
        .limit(1);
      if (error || !data?.length) return null;
      return flatten(data[0]);
    },

    async create(entity, input) {
      const sb = requireSupabase();
      const { clean, order } = splitData(input);
      const { data: { user } = {} } = await sb.auth.getUser();
      const { data, error } = await sb
        .from(TABLE)
        .insert({ site_id: getSiteId(), entity, order: order ?? 0, data: clean, owner: user?.id })
        .select()
        .single();
      if (error) throw error;
      return flatten(data);
    },

    async update(entity, id, patch) {
      const sb = requireSupabase();
      const { clean, order } = splitData(patch);
      const updates = { updated_at: new Date().toISOString() };
      if (order !== undefined) updates.order = order;
      if (Object.keys(clean).length) {
        const { data: cur } = await sb.from(TABLE).select('data').eq('id', id).single();
        updates.data = { ...(cur?.data || {}), ...clean };
      }
      const { data, error } = await sb.from(TABLE).update(updates).eq('id', id).select().single();
      if (error) throw error;
      return flatten(data);
    },

    async remove(entity, id) {
      const sb = requireSupabase();
      const { error } = await sb.from(TABLE).delete().eq('id', id);
      if (error) throw error;
      return { success: true };
    },
  },

  storage: {
    async uploadImage(file) {
      const sb = requireSupabase();
      const ext = (file.name?.split('.').pop() || 'jpg').toLowerCase();
      const path = `${getSiteId()}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await sb.storage.from('media').upload(path, file, {
        cacheControl: '3600',
        upsert: false,
        contentType: file.type || undefined,
      });
      if (error) throw error;
      const { data } = sb.storage.from('media').getPublicUrl(path);
      return data.publicUrl;
    },
  },

  sites: {
    async getBySlug(slug) {
      const sb = requireSupabase();
      const { data, error } = await sb.from('sites').select('*').eq('slug', slug).maybeSingle();
      if (error) return null;
      return data || null;
    },
    async listMine() {
      const sb = requireSupabase();
      const { data: { user } = {} } = await sb.auth.getUser();
      if (!user) return [];
      const { data, error } = await sb.from('sites').select('*').eq('owner', user.id).order('created_at');
      if (error) return [];
      return data || [];
    },
    async create({ slug, brandName, defaultTheme = 'aqua', defaultLang = 'en' }) {
      const sb = requireSupabase();
      const { data: { user } = {} } = await sb.auth.getUser();
      if (!user) throw new Error('You must be signed in.');
      const { data, error } = await sb
        .from('sites')
        .insert({
          slug,
          owner: user.id,
          brand_name: brandName || slug,
          default_theme: defaultTheme,
          default_lang: defaultLang,
        })
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    async getByCustomDomain(domain) {
      const sb = requireSupabase();
      const { data, error } = await sb.from('sites').select('*').eq('custom_domain', domain).maybeSingle();
      if (error) return null;
      return data || null;
    },
    async setCustomDomain(slug, domain) {
      const sb = requireSupabase();
      const { data, error } = await sb
        .from('sites')
        .update({ custom_domain: domain ? domain.toLowerCase().trim() : null })
        .eq('slug', slug)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
  },

  billing: {
    async startCheckout(slug, returnUrl) {
      const sb = requireSupabase();
      const { data, error } = await sb.functions.invoke('stripe-checkout', {
        body: { slug, returnUrl },
      });
      if (error) throw error;
      return data; // { url }
    },
    async openPortal(slug, returnUrl) {
      const sb = requireSupabase();
      const { data, error } = await sb.functions.invoke('stripe-portal', {
        body: { slug, returnUrl },
      });
      if (error) throw error;
      return data; // { url }
    },
  },
};
