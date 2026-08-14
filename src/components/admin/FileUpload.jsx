import React, { useRef, useState } from 'react';
import { Upload, Trash2, Loader2, FileText, ExternalLink } from 'lucide-react';
import { backend } from '@/lib/backend';

/**
 * Upload a file (e.g. a CV/resume PDF) from the user's computer to storage and
 * store the resulting URL. Accepts PDFs by default.
 */
export default function FileUpload({ value, onChange, accept = '.pdf,application/pdf' }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const url = await backend.storage.uploadImage(file);
      onChange(url);
    } catch (err) {
      setError(err?.message || 'Upload failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <input ref={inputRef} type="file" accept={accept} onChange={onFile} className="hidden" />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface/60 px-3 py-2 text-sm text-ink-text transition-colors hover:border-aqua/50 disabled:opacity-60"
        >
          {busy ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
          {busy ? 'Uploading…' : value ? 'Replace file' : 'Upload PDF'}
        </button>
        {value && !busy && (
          <>
            <a
              href={value}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-hairline px-3 py-2 text-sm text-aqua transition-colors hover:border-aqua/50"
            >
              <FileText size={15} /> View <ExternalLink size={12} />
            </a>
            <button
              type="button"
              onClick={() => onChange('')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-hairline px-3 py-2 text-sm text-ink-muted transition-colors hover:text-red-400"
            >
              <Trash2 size={15} /> Remove
            </button>
          </>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}
