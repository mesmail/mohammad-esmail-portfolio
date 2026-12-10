import React from 'react';
import { COLLECTIONS } from '@/lib/collections';
import { TextInput, TextArea, BoolInput, SelectInput, TagInput } from './fields';
import ImageUpload from './ImageUpload';
import FileUpload from './FileUpload';

// Renders one field control given its config + current record value.
function FieldControl({ field, record, set }) {
  const { key, type } = field;

  if (type === 'image') {
    return <ImageUpload value={record[key]} onChange={(v) => set(key, v)} />;
  }
  if (type === 'file') {
    return <FileUpload value={record[key]} onChange={(v) => set(key, v)} />;
  }
  if (type === 'bool') {
    return <BoolInput value={record[key]} onChange={(v) => set(key, v)} label={field.label} />;
  }
  if (type === 'select') {
    return <SelectInput value={record[key]} onChange={(v) => set(key, v)} options={field.options} />;
  }
  if (type === 'tags') {
    if (field.bilingual) {
      return (
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-ink-muted/70">EN</span>
            <TagInput value={record[`${key}_en`]} onChange={(v) => set(`${key}_en`, v)} multiline={field.multiline} />
          </div>
          <div>
            <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-ink-muted/70">ع</span>
            <TagInput value={record[`${key}_ar`]} onChange={(v) => set(`${key}_ar`, v)} multiline={field.multiline} />
          </div>
          <div>
            <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-ink-muted/70">PT</span>
            <TagInput value={record[`${key}_pt`]} onChange={(v) => set(`${key}_pt`, v)} multiline={field.multiline} />
          </div>
        </div>
      );
    }
    return <TagInput value={record[key]} onChange={(v) => set(key, v)} multiline={field.multiline} />;
  }

  const Ctrl = type === 'textarea' ? TextArea : TextInput;
  const extra = type === 'textarea' ? { rows: field.rows || 4 } : {};

  if (field.bilingual) {
    return (
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-ink-muted/70">EN</span>
          <Ctrl value={record[`${key}_en`]} onChange={(v) => set(`${key}_en`, v)} dir="ltr" {...extra} />
        </div>
        <div>
          <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-ink-muted/70">ع</span>
          <Ctrl value={record[`${key}_ar`]} onChange={(v) => set(`${key}_ar`, v)} dir="rtl" {...extra} />
        </div>
        <div>
          <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-ink-muted/70">PT</span>
          <Ctrl value={record[`${key}_pt`]} onChange={(v) => set(`${key}_pt`, v)} dir="ltr" {...extra} />
        </div>
      </div>
    );
  }

  return <Ctrl value={record[key]} onChange={(v) => set(key, v)} {...extra} />;
}

export default function RecordForm({ name, value, onChange }) {
  const cfg = COLLECTIONS[name];
  const set = (k, v) => onChange({ ...value, [k]: v });

  return (
    <div className="space-y-5">
      {cfg.fields.map((field) => (
        <div key={field.key}>
          <label className="mb-1.5 block text-sm font-medium text-ink-text">{field.label}</label>
          <FieldControl field={field} record={value} set={set} />
        </div>
      ))}
    </div>
  );
}
