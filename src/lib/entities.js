// Data layer: react-query wrappers over the pluggable backend (see src/lib/backend).
// The public site reads with these hooks; the admin panel writes with the
// mutation hooks. Reads fail soft (empty), so a missing/locked entity simply
// hides its section rather than crashing the page.

import { backend } from '@/lib/backend';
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

/** List collection sorted by `order` (ascending). Returns [] on error. */
export function useCollection(name, { enabled = true } = {}) {
  return useQuery({
    queryKey: colKey(name),
    queryFn: () => backend.data.list(name, 'order', 500),
    enabled,
    staleTime: 30_000,
    retry: false,
  });
}

/** Single-record entity (Profile / Contact / SiteSettings). Returns null if none. */
export function useSingle(name) {
  return useQuery({
    queryKey: singleKey(name),
    queryFn: () => backend.data.getSingle(name),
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
    mutationFn: (data) => backend.data.create(name, data),
    onSuccess: () => invalidate(qc, name),
  });
}

/** Update record `id` in `name`. Variables: { id, data }. */
export function useUpdate(name) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars) => {
      const { id, data } = /** @type {any} */ (vars);
      return backend.data.update(name, id, data);
    },
    onSuccess: () => invalidate(qc, name),
  });
}

/** Delete record `id` in `name`. */
export function useRemove(name) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => backend.data.remove(name, /** @type {any} */ (id)),
    onSuccess: () => invalidate(qc, name),
  });
}

/**
 * Upsert a single-record entity: update the existing row or create the first one.
 */
export function useUpsertSingle(name) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      const payload = /** @type {any} */ (data);
      const existing = await backend.data.getSingle(name);
      if (existing?.id) return backend.data.update(name, existing.id, payload);
      return backend.data.create(name, payload);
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
      const updates = ids.map((id, index) => backend.data.update(name, id, { order: index }));
      return Promise.all(updates);
    },
    onSuccess: () => invalidate(qc, name),
  });
}
