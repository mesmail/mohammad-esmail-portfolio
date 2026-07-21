import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';

export const inputCls =
  'w-full rounded-lg border border-hairline bg-ink/60 px-3 py-2 text-sm text-ink-text placeholder:text-ink-muted/60 outline-none transition-colors focus:border-aqua/60';

export function TextInput({ value, onChange, placeholder, dir }) {
  return (
    <input
      type="text"
      dir={dir}
      value={value || ''}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={inputCls}
    />
  );
}

export function TextArea({ value, onChange, placeholder, dir, rows = 4 }) {
  return (
    <textarea
      dir={dir}
      rows={rows}
      value={value || ''}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={`${inputCls} resize-y leading-relaxed`}
    />
  );
}

export function BoolInput({ value, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={!!value}
      onClick={() => onChange(!value)}
      className="inline-flex items-center gap-3"
    >
      <span
        className={`relative h-6 w-11 rounded-full transition-colors ${
          value ? 'bg-aqua' : 'bg-hairline'
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
            value ? 'ltr:translate-x-[1.375rem] rtl:-translate-x-[1.375rem] ltr:left-0.5 rtl:right-0.5' : 'ltr:left-0.5 rtl:right-0.5'
          }`}
        />
      </span>
      {label && <span className="text-sm text-ink-muted">{label}</span>}
    </button>
  );
}

export function SelectInput({ value, onChange, options }) {
  return (
    <select
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value)}
      className={inputCls}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function TagInput({ value = [], onChange, multiline = false, placeholder }) {
  const [draft, setDraft] = useState('');
  const tags = Array.isArray(value) ? value : [];

  const add = () => {
    const v = draft.trim();
    if (!v) return;
    onChange([...tags, v]);
    setDraft('');
  };
  const remove = (i) => onChange(tags.filter((_, idx) => idx !== i));

  return (
    <div className="rounded-lg border border-hairline bg-ink/60 p-2">
      {tags.length > 0 && (
        <ul className={multiline ? 'mb-2 space-y-1.5' : 'mb-2 flex flex-wrap gap-1.5'}>
          {tags.map((tag, i) => (
            <li
              key={i}
              className={`group flex items-center gap-1.5 rounded-md border border-hairline bg-surface/60 px-2 py-1 text-xs text-ink-text ${
                multiline ? 'justify-between' : ''
              }`}
            >
              <span className={multiline ? 'flex-1 leading-relaxed' : ''}>{tag}</span>
              <button
                type="button"
                onClick={() => remove(i)}
                aria-label="Remove"
                className="text-ink-muted/60 transition-colors hover:text-red-400"
              >
                <X size={13} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex items-start gap-1.5">
        {multiline ? (
          <textarea
            rows={2}
            value={draft}
            placeholder={placeholder || 'Add item, then press +'}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); add(); }
            }}
            className={`${inputCls} resize-y`}
          />
        ) : (
          <input
            type="text"
            value={draft}
            placeholder={placeholder || 'Add tag, press Enter'}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') { e.preventDefault(); add(); }
            }}
            className={inputCls}
          />
        )}
        <button
          type="button"
          onClick={add}
          aria-label="Add"
          className="shrink-0 rounded-lg border border-hairline bg-surface/60 p-2 text-aqua transition-colors hover:border-aqua/50"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}
