import React, { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import SectionHeading from '@/components/SectionHeading';
import { experience, earlierExperience } from '@/lib/translations';
import { ChevronDown, MapPin } from 'lucide-react';

export default function Experience() {
  const { t, isAr } = useLanguage();
  const [showEarlier, setShowEarlier] = useState(false);

  return (
    <section id="experience" className="border-t border-hairline bg-[#0c121d] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.experience.label} title={t.experience.title} />

        <div className="relative mt-12">
          {/* timeline axis */}
          <div className="absolute bottom-0 top-0 w-px bg-gradient-to-b from-aqua/40 via-hairline to-transparent ltr:left-0 rtl:right-0" />

          <div className="space-y-10 ltr:pl-8 rtl:pr-8">
            {experience.map((role, i) => {
              const points = isAr ? role.points_ar : role.points_en;
              return (
                <div key={i} className="relative lang-fade">
                  {/* node */}
                  <span className="absolute -left-[1.375rem] top-1.5 h-2.5 w-2.5 rounded-full border border-aqua bg-ink shadow-[0_0_8px_rgba(94,234,212,0.5)] rtl:-right-[1.375rem] rtl:left-auto ltr:left-[-1.375rem]" />

                  <div className="rounded-2xl border border-hairline bg-surface/40 p-5 transition-colors hover:border-aqua/25 sm:p-6">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-ink-text">
                          {isAr ? role.role_ar : role.role_en}
                        </h3>
                        <p className="mt-0.5 text-sm text-aqua">{role.company}</p>
                      </div>
                      <div className="sm:text-end">
                        <span className="font-mono text-xs text-ink-muted">{role.period}</span>
                        <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-muted/70 sm:justify-end">
                          <MapPin size={11} />
                          {role.location}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {points.map((pt, pi) => (
                        <li key={pi} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-aqua/60" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}

            {/* earlier career (collapsed) */}
            <div className="relative">
              <span className="absolute -left-[1.375rem] top-1.5 h-2.5 w-2.5 rounded-full border border-hairline bg-ink rtl:-right-[1.375rem] rtl:left-auto ltr:left-[-1.375rem]" />
              <button
                onClick={() => setShowEarlier((s) => !s)}
                className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface/30 px-4 py-2 text-sm text-ink-muted transition-colors hover:border-aqua/30 hover:text-aqua"
                aria-expanded={showEarlier}
              >
                <ChevronDown size={16} className={`transition-transform ${showEarlier ? 'rotate-180' : ''}`} />
                {t.experience.earlierLabel}
              </button>

              {showEarlier && (
                <div className="mt-4 space-y-3">
                  {earlierExperience.map((role, i) => (
                    <div key={i} className="rounded-xl border border-hairline/60 bg-surface/20 p-4">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm font-medium text-ink-text">
                          {isAr ? role.role_ar : role.role_en}
                          <span className="text-ink-muted"> · {role.company}</span>
                        </p>
                        <span className="font-mono text-xs text-ink-muted">{role.period}</span>
                      </div>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-muted/70">
                        <MapPin size={11} />
                        {role.location}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}