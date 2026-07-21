import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import SectionHeading from '@/components/SectionHeading';
import { expertise } from '@/lib/translations';

export default function Expertise() {
  const { t, isAr } = useLanguage();

  return (
    <section id="expertise" className="border-t border-hairline bg-[#0c121d] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.expertise.label} title={t.expertise.title} subtitle={t.expertise.subtitle} />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((group, gi) => (
            <div
              key={gi}
              className="group rounded-2xl border border-hairline bg-surface/40 p-6 transition-colors hover:border-aqua/30"
            >
              <div className="mb-4 flex items-center gap-2">
                <span className="font-mono text-[10px] text-aqua/60">
                  {String(gi + 1).padStart(2, '0')}
                </span>
                <h3 className="text-base font-semibold text-ink-text">
                  {isAr ? group.title_ar : group.title_en}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, si) => (
                  <span
                    key={si}
                    className="rounded-md border border-hairline bg-ink/60 px-2.5 py-1 font-mono text-xs text-ink-muted transition-colors group-hover:border-hairline/80 hover:text-aqua"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}