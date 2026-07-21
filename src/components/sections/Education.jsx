import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import SectionHeading from '@/components/SectionHeading';
import { education, certifications } from '@/lib/translations';
import { GraduationCap, Award } from 'lucide-react';

export default function Education() {
  const { t, isAr } = useLanguage();

  return (
    <section id="education" className="border-t border-hairline bg-[#0c121d] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.education.label} title={t.education.title} />

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {/* education */}
          <div className="lang-fade space-y-4">
            <div className="flex items-center gap-2 text-aqua">
              <GraduationCap size={18} />
              <span className="font-mono text-xs uppercase tracking-[0.2em]">{t.education.label.split('—')[0].trim()}</span>
            </div>
            {education.map((e, i) => (
              <div key={i} className="rounded-2xl border border-hairline bg-surface/40 p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold text-ink-text">
                    {isAr ? e.degree_ar : e.degree_en}
                  </h3>
                  <span className="shrink-0 font-mono text-xs text-ink-muted">{e.period}</span>
                </div>
                <p className="mt-1 text-sm text-aqua">{e.institution}</p>
                {(isAr ? e.detail_ar : e.detail_en) && (
                  <p className="mt-2 text-sm text-ink-muted">
                    {isAr ? e.detail_ar : e.detail_en}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* certifications */}
          <div className="lang-fade space-y-4">
            <div className="flex items-center gap-2 text-aqua">
              <Award size={18} />
              <span className="font-mono text-xs uppercase tracking-[0.2em]">{t.education.certsLabel}</span>
            </div>
            <div className="rounded-2xl border border-hairline bg-surface/40 p-5">
              <ul className="divide-y divide-hairline/60">
                {certifications.map((c, i) => (
                  <li key={i} className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
                    <div>
                      <p className="text-sm font-medium text-ink-text">{c.title}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">{c.issuer}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-aqua/70">{c.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}