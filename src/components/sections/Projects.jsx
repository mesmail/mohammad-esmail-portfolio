import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { useCollection, loc } from '@/lib/entities';
import SectionHeading from '@/components/SectionHeading';
import { ArrowUpRight } from 'lucide-react';

const statusFor = (p, lang) => (p[`status_${lang}`]?.length ? p[`status_${lang}`] : (p.status_en || []));

export default function Projects() {
  const { t, lang } = useLanguage();
  const { data: projects = [] } = useCollection('Project');

  if (projects.length === 0) return null;

  return (
    <section id="projects" className="border-t border-hairline bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.projects.label} title={t.projects.title} subtitle={t.projects.subtitle} />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {projects.map((p, i) => {
            const tech = p.techTags || [];
            const Wrapper = p.link ? 'a' : 'article';
            const linkProps = p.link
              ? { href: p.link, target: '_blank', rel: 'noopener noreferrer' }
              : {};
            return (
              <Wrapper
                key={p.id}
                {...linkProps}
                className="lang-fade group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-surface/40 p-6 transition-all hover:-translate-y-1 hover:border-aqua/30"
              >
                <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-aqua-2 to-aqua" />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-aqua-2">
                    {p.period || String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-2">
                    {p.period && <span className="font-mono text-xs text-ink-muted">{String(i + 1).padStart(2, '0')}</span>}
                    {p.link && (
                      <ArrowUpRight
                        size={15}
                        className="text-ink-muted/40 transition-all group-hover:text-aqua rtl:rotate-180"
                      />
                    )}
                  </div>
                </div>

                <h3 className="mt-4 text-lg font-semibold leading-snug text-ink-text">
                  {loc(p, 'name', lang)}
                </h3>
                {loc(p, 'subtitle', lang) && (
                  <p className="mt-1 text-sm text-aqua">{loc(p, 'subtitle', lang)}</p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {loc(p, 'description', lang)}
                </p>

                {statusFor(p, lang).length > 0 && (
                  <ul className="mt-4 flex-1 space-y-1.5">
                    {statusFor(p, lang).map((s, si) => (
                      <li key={si} className="flex gap-2 text-xs leading-relaxed text-ink-muted/80">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-aqua-2/60" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {statusFor(p, lang).length === 0 && <div className="flex-1" />}

                {tech.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-hairline/60 pt-4">
                    {tech.map((techName, ti) => (
                      <span key={ti} className="rounded font-mono text-[11px] text-ink-muted/80">
                        {techName}
                        {ti < tech.length - 1 && <span className="ms-1.5 text-aqua/30">·</span>}
                      </span>
                    ))}
                  </div>
                )}
              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
