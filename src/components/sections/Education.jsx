import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { useCollection, loc } from '@/lib/entities';
import SectionHeading from '@/components/SectionHeading';
import CertificateFrame from '@/components/sections/CertificateFrame';

export default function Education() {
  const { t, lang } = useLanguage();
  const { data: items = [] } = useCollection('Education');

  if (items.length === 0) return null;

  return (
    <section id="education" className="border-t border-hairline bg-surface/20 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.education.label} title={t.education.title} />

        <div className="relative mt-14 ltr:pl-8 rtl:pr-8">
          {/* axis */}
          <div className="absolute bottom-2 top-2 w-px bg-gradient-to-b from-aqua-2/50 via-hairline to-transparent ltr:left-0 rtl:right-0" />

          <div className="space-y-9">
            {items.map((e) => {
              const isSunderland = /sunderland/i.test(loc(e, 'institution', lang));
              return (
              <div key={e.id} className="relative lang-fade">
                <span className="absolute top-1.5 h-3 w-3 rounded-full border-2 border-aqua-2 bg-ink ltr:left-[-2.05rem] rtl:right-[-2.05rem]" />
                {e.period && (
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-aqua-2">{e.period}</p>
                )}
                <h3 className="mt-1 font-heading text-lg font-bold text-ink-text">{loc(e, 'degree', lang)}</h3>
                <p className="mt-0.5 text-sm text-ink-muted">{loc(e, 'institution', lang)}</p>
                {loc(e, 'note', lang) && (
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted/80">{loc(e, 'note', lang)}</p>
                )}
                {isSunderland && <CertificateFrame />}
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}