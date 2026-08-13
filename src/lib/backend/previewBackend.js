// Read-only "preview" backend: serves the bundled seed content with no database.
// Handy for a live demo / first-run preview (VITE_BACKEND=preview). Writes are
// disabled.
import { SEED } from '@/lib/seed';

const withMeta = (o, i) => ({
  id: `seed-${i}`,
  order: o.order ?? i,
  created_date: new Date(2025, 0, 1 + i).toISOString(),
  ...o,
});

const readonly = () => { throw new Error('Preview is read-only.'); };

export const previewBackend = {
  key: 'preview',

  data: {
    async list(entity) {
      const rows = SEED[entity];
      return Array.isArray(rows) ? rows.map(withMeta) : [];
    },
    async getSingle(entity) {
      const rec = SEED[entity];
      if (!rec) return null;
      return Array.isArray(rec) ? (rec[0] ? withMeta(rec[0], 0) : null) : withMeta(rec, 0);
    },
    create: readonly,
    update: readonly,
    remove: readonly,
  },

  storage: { uploadImage: readonly },

  sites: {
    async getBySlug() { return null; },
    async listMine() { return []; },
    create: readonly,
    async getByCustomDomain() { return null; },
    setCustomDomain: readonly,
  },

  billing: { startCheckout: readonly, openPortal: readonly },
};
