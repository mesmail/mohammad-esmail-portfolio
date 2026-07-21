// Data layer: thin react-query wrappers over the Base44 entities SDK.
// The public site reads with these hooks; the admin panel writes with the
// mutation hooks. Reads fail soft (empty), so a missing/locked entity simply
// hides its section rather than crashing the page.

import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export const LIST_ENTITIES = [
  'Stat',
  'ExpertiseGroup',
  'Research',
  'Experience',
  'Project',
  'Education',
  'Certification',
];

export const SINGLE_ENTITIES = ['Profile', 'Contact', 'SiteSettings'];

/** Resolve a localized field: field_<lang> with sensible fallbacks. */
export function loc(record, field, lang) {
  if (!record) return '';
  return (
    record[`${field}_${lang}`] ||
    record[`${field}_en`] ||
    record[`${field}_ar`] ||
    ''
  );
}

const colKey = (name) => ['collection', name];
const singleKey = (name) => ['single', name];

async function safeList(name, sort = 'order', limit = 500) {
  try {
    const rows = await base44.entities[name].list(sort, limit);
    return Array.isArray(rows) ? rows : [];
  } catch (err) {
    // Entity not yet created / not readable → treat as empty so the section hides.
    return [];
  }
}

/** List collection sorted by `order` (ascending). Returns [] on error. */
export function useCollection(name, { enabled = true } = {}) {
  return useQuery({
    queryKey: colKey(name),
    queryFn: () => safeList(name, 'order', 500),
    enabled,
    staleTime: 30_000,
    retry: false,
  });
}

/** Single-record entity (Profile / Contact / SiteSettings). Returns null if none. */
export function useSingle(name) {
  return useQuery({
    queryKey: singleKey(name),
    queryFn: async () => {
      const rows = await safeList(name, 'created_date', 1);
      return rows[0] || null;
    },
    staleTime: 30_000,
    retry: false,
  });
}

function invalidate(qc, name) {
  qc.invalidateQueries({ queryKey: colKey(name) });
  qc.invalidateQueries({ queryKey: singleKey(name) });
}

/** Create a record in `name`. */
export function useCreate(name) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => base44.entities[name].create(/** @type {any} */ (data)),
    onSuccess: () => invalidate(qc, name),
  });
}

/** Update record `id` in `name`. Variables: { id, data }. */
export function useUpdate(name) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars) => {
      const { id, data } = /** @type {any} */ (vars);
      return base44.entities[name].update(id, data);
    },
    onSuccess: () => invalidate(qc, name),
  });
}

/** Delete record `id` in `name`. */
export function useRemove(name) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => base44.entities[name].delete(/** @type {any} */ (id)),
    onSuccess: () => invalidate(qc, name),
  });
}

/**
 * Upsert a single-record entity: update the existing row or create the first one.
 * Returns the saved record.
 */
export function useUpsertSingle(name) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      const payload = /** @type {any} */ (data);
      const rows = await safeList(name, 'created_date', 1);
      if (rows[0]?.id) return base44.entities[name].update(rows[0].id, payload);
      return base44.entities[name].create(payload);
    },
    onSuccess: () => invalidate(qc, name),
  });
}

/** Persist a new ordering by writing each record's `order` field. */
export function useReorder(name) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (orderedIds) => {
      const ids = /** @type {any} */ (orderedIds);
      const updates = ids.map((id, index) =>
        base44.entities[name].update(id, { order: index }),
      );
      return Promise.all(updates);
    },
    onSuccess: () => invalidate(qc, name),
  });
}
