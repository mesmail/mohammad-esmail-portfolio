import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { GripVertical, Pencil, Trash2, Plus, Save, X } from 'lucide-react';
import { COLLECTIONS, emptyRecord, rowTitle, normalizeRecord } from '@/lib/collections';
import {
  useCollection, useSingle, useCreate, useUpdate, useRemove, useUpsertSingle, useReorder,
} from '@/lib/entities';
import RecordForm from './RecordForm';

function SingleEditor({ name }) {
  const cfg = COLLECTIONS[name];
  const { data, isLoading } = useSingle(name);
  const upsert = useUpsertSingle(name);
  const [form, setForm] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!isLoading) setForm({ ...emptyRecord(name), ...normalizeRecord(name, data || {}) });
  }, [isLoading, data, name]);

  if (!form) return <p className="text-sm text-ink-muted">Loading…</p>;

  const save = async () => {
    setSaved(false);
    const { id, created_date, updated_date, created_by, created_by_id, ...clean } = form;
    await upsert.mutateAsync(clean);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div>
      <Header title={cfg.label}>
        <button
          onClick={save}
          disabled={upsert.isPending}
          className="inline-flex items-center gap-2 rounded-lg bg-aqua px-4 py-2 text-sm font-semibold text-on-accent transition-colors hover:bg-aqua/90 disabled:opacity-60"
        >
          <Save size={15} />
          {upsert.isPending ? 'Saving…' : 'Save'}
        </button>
      </Header>
      {saved && <p className="mb-4 text-sm text-aqua">Saved ✓</p>}
      <div className="rounded-2xl border border-hairline bg-surface/40 p-5 sm:p-6">
        <RecordForm name={name} value={form} onChange={setForm} />
      </div>
    </div>
  );
}

function ListEditor({ name }) {
  const cfg = COLLECTIONS[name];
  const { data = [], isLoading } = useCollection(name);
  const create = useCreate(name);
  const update = useUpdate(name);
  const remove = useRemove(name);
  const reorder = useReorder(name);

  const [rows, setRows] = useState([]);
  const [editing, setEditing] = useState(null); // record being edited/created
  const [isNew, setIsNew] = useState(false);

  useEffect(() => { setRows(data); }, [data]);

  const startAdd = () => {
    setEditing({ ...emptyRecord(name), order: rows.length });
    setIsNew(true);
  };
  const startEdit = (record) => {
    setEditing({ ...emptyRecord(name), ...normalizeRecord(name, record) });
    setIsNew(false);
  };
  const cancel = () => { setEditing(null); setIsNew(false); };

  const save = async () => {
    const { id, created_date, updated_date, created_by, created_by_id, ...clean } = editing;
    if (isNew) await create.mutateAsync(clean);
    else await update.mutateAsync({ id, data: clean });
    cancel();
  };

  const onDelete = async (record) => {
    if (!window.confirm(`Delete "${rowTitle(name, record)}"?`)) return;
    await remove.mutateAsync(record.id);
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const next = Array.from(rows);
    const [moved] = next.splice(result.source.index, 1);
    next.splice(result.destination.index, 0, moved);
    setRows(next);
    reorder.mutate(next.map((r) => r.id));
  };

  const saving = create.isPending || update.isPending;

  return (
    <div>
      <Header title={cfg.label}>
        {!editing && (
          <button
            onClick={startAdd}
            className="inline-flex items-center gap-2 rounded-lg bg-aqua px-4 py-2 text-sm font-semibold text-on-accent transition-colors hover:bg-aqua/90"
          >
            <Plus size={15} />
            Add
          </button>
        )}
      </Header>

      {editing ? (
        <div className="rounded-2xl border border-hairline bg-surface/40 p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-ink-text">
              {isNew ? 'New item' : 'Edit item'}
            </h3>
            <button onClick={cancel} className="text-ink-muted hover:text-ink-text" aria-label="Close">
              <X size={18} />
            </button>
          </div>
          <RecordForm name={name} value={editing} onChange={setEditing} />
          <div className="mt-6 flex gap-3">
            <button
              onClick={save}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-aqua px-4 py-2 text-sm font-semibold text-on-accent transition-colors hover:bg-aqua/90 disabled:opacity-60"
            >
              <Save size={15} />
              {saving ? 'Saving…' : 'Save'}
            </button>
            <button
              onClick={cancel}
              className="rounded-lg border border-hairline px-4 py-2 text-sm text-ink-muted transition-colors hover:text-ink-text"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : isLoading ? (
        <p className="text-sm text-ink-muted">Loading…</p>
      ) : rows.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-hairline bg-surface/20 p-10 text-center">
          <p className="text-sm text-ink-muted">No items yet — add one.</p>
        </div>
      ) : (
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId={`list-${name}`}>
            {(provided) => (
              <ul ref={provided.innerRef} {...provided.droppableProps} className="space-y-2">
                {rows.map((record, index) => (
                  <Draggable key={record.id} draggableId={record.id} index={index}>
                    {(dp, snapshot) => (
                      <li
                        ref={dp.innerRef}
                        {...dp.draggableProps}
                        className={`flex items-center gap-3 rounded-xl border bg-surface/40 p-3 ${
                          snapshot.isDragging ? 'border-aqua/50' : 'border-hairline'
                        }`}
                      >
                        <span
                          {...dp.dragHandleProps}
                          className="cursor-grab text-ink-muted/60 hover:text-aqua"
                          aria-label="Drag to reorder"
                        >
                          <GripVertical size={16} />
                        </span>
                        <span className="flex-1 truncate text-sm text-ink-text">
                          {rowTitle(name, record)}
                        </span>
                        <button
                          onClick={() => startEdit(record)}
                          className="rounded-md p-1.5 text-ink-muted transition-colors hover:text-aqua"
                          aria-label="Edit"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => onDelete(record)}
                          className="rounded-md p-1.5 text-ink-muted transition-colors hover:text-red-400"
                          aria-label="Delete"
                        >
                          <Trash2 size={15} />
                        </button>
                      </li>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </ul>
            )}
          </Droppable>
        </DragDropContext>
      )}
    </div>
  );
}

function Header({ title, children }) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h2 className="font-heading text-2xl font-bold text-ink-text">{title}</h2>
      {children}
    </div>
  );
}

export default function CollectionEditor() {
  const { collection } = useParams();
  const cfg = useMemo(() => COLLECTIONS[collection], [collection]);

  if (!cfg) {
    return <p className="text-sm text-ink-muted">Unknown collection.</p>;
  }
  return cfg.kind === 'single' ? <SingleEditor name={collection} /> : <ListEditor name={collection} />;
}
