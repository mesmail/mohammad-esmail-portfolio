import React from 'react';

// Academic-style section header: a small uppercase kicker, a large centered
// serif heading, a short gradient underline, and an optional subtitle.
export default function SectionHeading({ label, title, subtitle = null }) {
  return (
    <div className="flex flex-col items-center text-center">
      {label && (
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-aqua-2">
          {label}
        </span>
      )}
      <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-balance text-ink-text sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <span className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-aqua-2 to-aqua" />
      {subtitle && (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
