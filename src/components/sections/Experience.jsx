import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { useCollection, loc } from '@/lib/entities';
import SectionHeading from '@/components/SectionHeading';
import { MapPin } from 'lucide-react';

export default function Experience() {
  const { t, lang } = useLanguage();
  const { data: roles = [] } = useCollection('Experience');

  if (roles.length === 0) return null;

  const periodOf = (r) => {
    const end = r.current ? t.experience.present : r.endDate;
    return [r.startDate, end].filter(Boolean).join(' – ');
  };

  return (
    <section id="experience" className="border-t border-hairline bg-surface/20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.experience.label} title={t.experience.title} />

        <div className="relative mt-12">
          <div className="absolute bottom-0 top-0 w-px bg-gradient-to-b from-aqua/40 via-hairline to-transparent ltr:left-0 rtl:right-0" />

          <div className="space-y-10 ltr:pl-8 rtl:pr-8">
            {roles.map((role) => {
              const bullets = role[`bullets_${lang}`]?.length ? role[`bullets_${lang}`] : (role.bullets_en || []);
              const company = loc(role, 'company', lang);
              const sector = loc(role, 'sector', lang);
              const location = loc(role, 'location', lang);
              return (
                <div key={role.id} className="relative lang-fade">
                  <span className="absolute top-1.5 h-2.5 w-2.5 rounded-full border border-aqua bg-ink shadow-[0_0_8px_rgb(var(--accent-rgb)/0.5)] ltr:left-[-1.375rem] rtl:right-[-1.375rem]" />

                  <div className="rounded-2xl border border-hairline bg-surface/40 p-5 transition-colors hover:border-aqua/25 sm:p-6">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-ink-text">
                          {loc(role, 'role', lang)}
                        </h3>
                        <p className="mt-0.5 text-sm text-aqua">
                          {company}
                          {sector && <span className="text-ink-muted"> · {sector}</span>}
                        </p>
                      </div>
                      <div className="sm:text-end">
                        <span className="font-mono text-xs text-ink-muted">{periodOf(role)}</span>
                        {location && (
                          <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-muted/70 sm:justify-end">
                            <MapPin size={11} />
                            {location}
                          </p>
                        )}
                      </div>
                    </div>

                    {bullets.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {bullets.map((pt, pi) => (
                          <li key={pi} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-aqua/60" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
