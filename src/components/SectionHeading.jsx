import React from 'react';

export default function SectionHeading({ label, title, subtitle = null, align = 'start' }) {
  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start text-start';
  return (
    <div className={`flex flex-col gap-4 ${alignClass}`}>
      <span className="font-mono text-xs uppercase tracking-[0.25em] text-aqua/80">
        {label}
      </span>
      <h2 className="text-3xl font-semibold leading-tight text-balance sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-base text-ink-muted sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}