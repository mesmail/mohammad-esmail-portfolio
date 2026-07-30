// Base44 implementation of the backend interface. Wraps the Base44 SDK so the
// rest of the app never imports base44 directly.

import { base44 } from '@/api/base44Client';

export const base44Backend = {
  key: 'base44',

  data: {
    async list(entity, sort = 'order', limit = 500) {
      try {
        const rows = await base44.entities[entity].list(sort, limit);
        return Array.isArray(rows) ? rows : [];
      } catch {
        return [];
      }
    },
    async getSingle(entity) {
      try {
        const rows = await base44.entities[entity].list('created_date', 1);
        return rows?.[0] || null;
      } catch {
        return null;
      }
    },
    create: (entity, data) => base44.entities[entity].create(data),
    update: (entity, id, data) => base44.entities[entity].update(id, data),
    remove: (entity, id) => base44.entities[entity].delete(id),
  },

  storage: {
    async uploadImage(file) {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      return file_url;
    },
  },

  // Multi-tenancy is a Supabase-only capability; base44 runs single-tenant.
  sites: {
    async getBySlug() { return null; },
    async listMine() { return []; },
    async create() { throw new Error('Multi-tenant sites require the Supabase backend.'); },
    async getByCustomDomain() { return null; },
    async setCustomDomain() { throw new Error('Custom domains require the Supabase backend.'); },
  },

  billing: {
    async startCheckout() { throw new Error('Billing requires the Supabase backend.'); },
    async openPortal() { throw new Error('Billing requires the Supabase backend.'); },
  },
};
