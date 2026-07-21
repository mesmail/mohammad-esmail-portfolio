import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import SectionHeading from '@/components/SectionHeading';
import { projects } from '@/lib/translations';

export default function Projects() {
  const { t, isAr } = useLanguage();

  return (
    <section id="projects" className="border-t border-hairline bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.projects.label} title={t.projects.title} subtitle={t.projects.subtitle} />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {projects.map((p, i) => (
            <article
              key={i}
              className="lang-fade group flex flex-col rounded-2xl border border-hairline bg-surface/40 p-6 transition-all hover:-translate-y-1 hover:border-aqua/30"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-aqua/60">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-mono text-xs text-ink-muted">{p.period}</span>
              </div>

              <h3 className="mt-4 text-lg font-semibold leading-snug text-ink-text">
                {p.title}
              </h3>
              <p className="mt-1 text-sm text-aqua">{isAr ? p.role_ar : p.role_en}</p>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                {isAr ? p.desc_ar : p.desc_en}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-hairline/60 pt-4">
                {p.tech.map((tech, ti) => (
                  <span
                    key={ti}
                    className="rounded font-mono text-[11px] text-ink-muted/80"
                  >
                    {tech}
                    {ti < p.tech.length - 1 && <span className="ms-1.5 text-aqua/30">·</span>}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}