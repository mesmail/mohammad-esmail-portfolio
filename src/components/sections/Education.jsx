import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { useCollection, loc } from '@/lib/entities';
import { languages } from '@/lib/translations';
import SectionHeading from '@/components/SectionHeading';
import InstitutionCrest from '@/components/sections/InstitutionCrest';

export default function Education() {
  const { t, lang } = useLanguage();
  const { data: items = [] } = useCollection('Education');

  if (items.length === 0) return null;

  return (
    <section id="education" className="border-t border-hairline bg-surface/20 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.education.label} title={t.education.title} />

        <div className="mt-14 grid items-start gap-6 sm:grid-cols-2">
          {items.map((e) => {
            const institution = loc(e, 'institution', lang);
            const [mainName, ...rest] = institution.split(',');
            const place = rest.join(',').trim();

            return (
              <article
                key={e.id}
                className="lang-fade group flex flex-col rounded-2xl border border-hairline bg-surface p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-aqua-2/40 hover:shadow-xl"
              >
                <InstitutionCrest name={mainName} />

                {e.period && (
                  <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-aqua-2">
                    {e.period}
                  </p>
                )}

                <h3 className="mt-2 font-heading text-xl font-bold leading-snug text-ink-text">
                  {loc(e, 'degree', lang)}
                </h3>

                <p className="mt-2 text-sm font-medium text-ink-muted">{mainName}</p>
                {place && (
                  <p className="mt-0.5 text-xs uppercase tracking-wider text-ink-muted/70">{place}</p>
                )}

                <span className="mx-auto mt-5 h-px w-10 bg-hairline" />

                {loc(e, 'note', lang) && (
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted/80">{loc(e, 'note', lang)}</p>
                )}

                {t.education.availableLabel && (
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-ink-muted/60">
                    {t.education.availableLabel}
                  </p>
                )}
              </article>
            );
          })}
        </div>

        {languages.length > 0 && (
          <div className="lang-fade mt-10 rounded-2xl border border-hairline bg-surface p-7 shadow-sm">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-aqua-2">
              {t.education.languagesLabel}
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {languages.map((l, i) => (
                <div key={i} className="flex flex-col">
                  <span className="font-heading text-base font-bold text-ink-text">{loc(l, 'name', lang)}</span>
                  <span className="mt-0.5 text-sm text-ink-muted">{loc(l, 'level', lang)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}