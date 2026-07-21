import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { useCollection, loc } from '@/lib/entities';
import SectionHeading from '@/components/SectionHeading';
import { Award } from 'lucide-react';

export default function Certifications() {
  const { t, lang } = useLanguage();
  const { data: items = [] } = useCollection('Certification');

  if (items.length === 0) return null;

  return (
    <section id="certifications" className="border-t border-hairline bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.certifications.label} title={t.certifications.title} />

        <div className="mt-12 rounded-2xl border border-hairline bg-surface/40 p-5 sm:p-6">
          <ul className="divide-y divide-hairline/60">
            {items.map((c) => (
              <li key={c.id} className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
                <div className="flex items-start gap-3">
                  <Award size={16} className="mt-0.5 shrink-0 text-aqua/70" />
                  <div>
                    <p className="text-sm font-medium text-ink-text">{loc(c, 'title', lang)}</p>
                    {loc(c, 'issuer', lang) && (
                      <p className="mt-0.5 text-xs text-ink-muted">{loc(c, 'issuer', lang)}</p>
                    )}
                  </div>
                </div>
                {c.year && <span className="shrink-0 font-mono text-xs text-aqua/70">{c.year}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
