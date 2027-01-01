import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { useCollection, loc } from '@/lib/entities';
import SectionHeading from '@/components/SectionHeading';
import { ArrowUpRight, ArrowRight, Star } from 'lucide-react';

const statusFor = (p, lang) => (p[`status_${lang}`]?.length ? p[`status_${lang}`] : (p.status_en || []));
const isInternal = (href) => typeof href === 'string' && href.startsWith('#');
const linkAttrs = (href) =>
  isInternal(href) ? { href } : { href, target: '_blank', rel: 'noopener noreferrer' };

function StatusList({ items }) {
  if (!items.length) return null;
  return (
    <ul className="space-y-1.5">
      {items.map((s, si) => (
        <li key={si} className="flex gap-2 text-xs leading-relaxed text-ink-muted/80">
          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-aqua-2/60" />
          <span>{s}</span>
        </li>
      ))}
    </ul>
  );
}

function TechRow({ tech }) {
  if (!tech.length) return null;
  return (
    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-hairline/60 pt-4">
      {tech.map((techName, ti) => (
        <span key={ti} className="rounded font-mono text-[11px] text-ink-muted/80">
          {techName}
          {ti < tech.length - 1 && <span className="ms-1.5 text-aqua/30">·</span>}
        </span>
      ))}
    </div>
  );
}

/** The featured (primary) project — full width. */
function FeaturedCard({ p, lang, primaryLabel, ctaLabel }) {
  const tech = p.techTags || [];
  const status = statusFor(p, lang);
  const internal = isInternal(p.link);
  const Wrapper = p.link ? 'a' : 'article';
  const linkProps = p.link ? linkAttrs(p.link) : {};
  return (
    <Wrapper
      {...linkProps}
      className="lang-fade group relative mb-4 flex flex-col overflow-hidden rounded-2xl border border-aqua/30 bg-surface/60 p-6 transition-all hover:-translate-y-1 hover:border-aqua/50 sm:p-8"
    >
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-aqua-2 to-aqua" />
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-aqua/40 bg-aqua/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-aqua">
          <Star size={11} fill="currentColor" />
          {primaryLabel}
        </span>
        {p.link && !internal && (
          <ArrowUpRight size={18} className="text-ink-muted/50 transition-all group-hover:text-aqua rtl:rotate-180" />
        )}
      </div>

      {status.length ? (
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-aqua-2">{p.period}</span>
            <h3 className="mt-2 font-heading text-2xl font-bold leading-snug text-ink-text">{loc(p, 'name', lang)}</h3>
            {loc(p, 'subtitle', lang) && <p className="mt-1 text-sm text-aqua">{loc(p, 'subtitle', lang)}</p>}
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{loc(p, 'description', lang)}</p>
          </div>
          <div className="md:border-s md:border-hairline/60 md:ps-6">
            <StatusList items={status} />
          </div>
        </div>
      ) : (
        <div className="mt-5">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-aqua-2">{p.period}</span>
          <h3 className="mt-2 font-heading text-2xl font-bold leading-snug text-ink-text">{loc(p, 'name', lang)}</h3>
          {loc(p, 'subtitle', lang) && <p className="mt-1 text-sm text-aqua">{loc(p, 'subtitle', lang)}</p>}
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted">{loc(p, 'description', lang)}</p>
          {internal && ctaLabel && (
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-aqua">
              {ctaLabel}
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </span>
          )}
        </div>
      )}
      <TechRow tech={tech} />
    </Wrapper>
  );
}

/** A standard project card in the grid. */
function ProjectCard({ p, index, lang }) {
  const tech = p.techTags || [];
  const status = statusFor(p, lang);
  const internal = isInternal(p.link);
  const Wrapper = p.link ? 'a' : 'article';
  const linkProps = p.link ? linkAttrs(p.link) : {};
  return (
    <Wrapper
      {...linkProps}
      className="lang-fade group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-surface/40 p-6 transition-all hover:-translate-y-1 hover:border-aqua/30"
    >
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-aqua-2 to-aqua" />
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-aqua-2">
          {p.period || String(index).padStart(2, '0')}
        </span>
        <div className="flex items-center gap-2">
          {p.period && <span className="font-mono text-xs text-ink-muted">{String(index).padStart(2, '0')}</span>}
          {p.link && !internal && (
            <ArrowUpRight size={15} className="text-ink-muted/40 transition-all group-hover:text-aqua rtl:rotate-180" />
          )}
        </div>
      </div>

      <h3 className="mt-4 text-lg font-semibold leading-snug text-ink-text">{loc(p, 'name', lang)}</h3>
      {loc(p, 'subtitle', lang) && <p className="mt-1 text-sm text-aqua">{loc(p, 'subtitle', lang)}</p>}
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">{loc(p, 'description', lang)}</p>

      {status.length > 0 && (
        <div className="mt-4 flex-1">
          <StatusList items={status} />
        </div>
      )}

      <div className="mt-auto">
        <TechRow tech={tech} />
      </div>
    </Wrapper>
  );
}

export default function Projects() {
  const { t, lang } = useLanguage();
  const { data: projects = [] } = useCollection('Project');

  if (projects.length === 0) return null;

  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="scroll-mt-20 border-t border-hairline bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.projects.label} title={t.projects.title} subtitle={t.projects.subtitle} />

        <div className="mt-12">
          <FeaturedCard
            p={featured}
            lang={lang}
            primaryLabel={t.projects.primaryLabel}
            ctaLabel={t.research?.viewResearchLabel}
          />

          {rest.length > 0 && (
            <div className="grid gap-4 md:grid-cols-3">
              {rest.map((p, i) => (
                <ProjectCard key={p.id} p={p} index={i + 2} lang={lang} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
