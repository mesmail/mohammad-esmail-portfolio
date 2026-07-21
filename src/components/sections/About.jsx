import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import SectionHeading from '@/components/SectionHeading';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="border-t border-hairline bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.about.label} title={t.about.title} />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="lang-fade space-y-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>

          {/* quick facts panel */}
          <aside className="lang-fade rounded-2xl border border-hairline bg-surface/50 p-6 backdrop-blur-sm">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-aqua/80">
              {t.about.factsTitle}
            </h3>
            <dl className="mt-5 space-y-4">
              {t.about.facts.map((f, i) => (
                <div key={i} className="border-b border-hairline/60 pb-4 last:border-0 last:pb-0">
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted/70">
                    {f.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink-text">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}