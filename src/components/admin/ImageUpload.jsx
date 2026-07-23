import React, { useRef, useState } from 'react';
import { Upload, Trash2, Loader2, ImageIcon } from 'lucide-react';
import { base44 } from '@/api/base44Client';

/**
 * Upload an image from the user's computer to Base44 public storage and store
 * the resulting URL. No manual URL needed.
 */
export default function ImageUpload({ value, onChange }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const pick = () => inputRef.current?.click();

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // allow re-selecting the same file later
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      onChange(file_url);
    } catch (err) {
      setError(err?.message || 'Upload failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex items-start gap-4">
      <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-hairline bg-ink/60">
        {value ? (
          <img src={value} alt="Preview" className="h-full w-full object-cover" />
        ) : (
          <ImageIcon size={22} className="text-ink-muted/50" />
        )}
      </div>

      <div className="flex-1">
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={onFile}
          className="hidden"
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={pick}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface/60 px-3 py-2 text-sm text-ink-text transition-colors hover:border-aqua/50 disabled:opacity-60"
          >
            {busy ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
            {busy ? 'Uploading…' : value ? 'Replace image' : 'Upload image'}
          </button>
          {value && !busy && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="inline-flex items-center gap-2 rounded-lg border border-hairline px-3 py-2 text-sm text-ink-muted transition-colors hover:text-red-400"
            >
              <Trash2 size={15} />
              Remove
            </button>
          )}
        </div>
        <p className="mt-2 text-xs text-ink-muted/70">
          JPG or PNG, a clear head-and-shoulders photo works best.
        </p>
        {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
      </div>
    </div>
  );
}
