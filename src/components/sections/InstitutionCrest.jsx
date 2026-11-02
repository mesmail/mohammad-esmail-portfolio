import React from 'react';

const STOP = new Set(['of', 'the', 'and', 'for', '&', 'in', 'at', 'de']);

/** Circular crest badge built from an institution's initials. */
export default function InstitutionCrest({ name = '' }) {
  const initials = name
    .split(/[\s,()]+/)
    .filter((w) => w && !STOP.has(w.toLowerCase()))
    .slice(0, 3)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-hairline bg-ink shadow-inner">
      <span className="absolute inset-1.5 rounded-full border border-dashed border-aqua-2/30" />
      <span className="font-heading text-xl font-bold tracking-wide text-aqua-2">
        {initials || '°'}
      </span>
    </div>
  );
}