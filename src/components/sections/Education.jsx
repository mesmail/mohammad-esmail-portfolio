import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { useCollection, loc } from '@/lib/entities';
import SectionHeading from '@/components/SectionHeading';
import { GraduationCap } from 'lucide-react';

export default function Education() {
  const { t, lang } = useLanguage();
  const { data: items = [] } = useCollection('Education');

  if (items.length === 0) return null;

  return (
    <section id="education" className="border-t border-hairline bg-surface/20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.education.label} title={t.education.title} />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {items.map((e) => (
            <div key={e.id} className="lang-fade rounded-2xl border border-hairline bg-surface/40 p-5">
              <div className="mb-3 flex items-center gap-2 text-aqua">
                <GraduationCap size={18} />
              </div>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-ink-text">
                  {loc(e, 'degree', lang)}
                </h3>
                {e.period && <span className="shrink-0 font-mono text-xs text-ink-muted">{e.period}</span>}
              </div>
              <p className="mt-1 text-sm text-aqua">{loc(e, 'institution', lang)}</p>
              {loc(e, 'note', lang) && (
                <p className="mt-2 text-sm text-ink-muted">{loc(e, 'note', lang)}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
