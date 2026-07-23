import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { useSingle, useCollection, loc } from '@/lib/entities';
import FederatedNetwork from '@/components/FederatedNetwork';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';

export default function Hero() {
  const { t, lang } = useLanguage();
  const { data: profile } = useSingle('Profile');
  const { data: stats = [] } = useCollection('Stat');

  const name = loc(profile, 'fullName', lang);
  const tagline = loc(profile, 'tagline', lang);
  const subline = loc(profile, 'subline', lang);
  const status = loc(profile, 'statusLabel', lang) || t.hero.available;
  const photo = profile?.profileImageUrl;

  // Hide the hero entirely until there is at least a name or tagline.
  if (!name && !tagline && stats.length === 0) return null;

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* background gradient + network */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink to-surface/40" />
      <div className="absolute inset-0 opacity-90">
        <FederatedNetwork />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(var(--bg-rgb))_85%)]" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse items-start gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-14">
          {/* text column */}
          <div className="w-full max-w-2xl">
            {profile?.availabilityOn && (
              <div className="lang-fade mb-6 inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface/60 px-4 py-1.5 backdrop-blur-sm">
                <span className="status-pulse inline-block h-2 w-2 rounded-full bg-green-400" />
                <span className="font-mono text-xs text-ink-muted">{status}</span>
              </div>
            )}

            <h1 className="lang-fade font-heading text-5xl font-bold leading-[1.05] tracking-tight text-ink-text sm:text-6xl md:text-7xl">
              {name}
            </h1>

            {tagline && (
              <p className="lang-fade mt-5 max-w-2xl text-xl font-medium text-aqua sm:text-2xl">
                {tagline}
              </p>
            )}

            {subline && (
              <p className="lang-fade mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {subline}
              </p>
            )}

            <div className="lang-fade mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-aqua px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-aqua/90"
              >
                {t.hero.ctaContact}
                <ArrowUpRight size={16} />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-hairline bg-surface/50 px-5 py-3 text-sm font-semibold text-ink-text backdrop-blur-sm transition-colors hover:border-aqua/40 hover:text-aqua"
              >
                <FolderGit2 size={16} />
                {t.hero.ctaProjects}
              </a>
            </div>

            {stats.length > 0 && (
              <div className="lang-fade mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-hairline pt-6">
                {stats.map((s) => (
                  <div key={s.id} className="flex flex-col">
                    <span className="font-heading text-2xl font-bold text-ink-text sm:text-3xl">
                      {s.value}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                      {loc(s, 'label', lang)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* portrait */}
          {photo && (
            <div className="lang-fade relative mx-auto shrink-0 lg:mx-0">
              <div
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-aqua/25 via-aqua-2/10 to-transparent blur-2xl"
                aria-hidden="true"
              />
              <img
                src={photo}
                alt={name || 'Profile photo'}
                loading="eager"
                className="relative aspect-[4/5] w-56 rounded-3xl border border-hairline object-cover object-center shadow-2xl sm:w-64 lg:w-72"
              />
              <span
                className="pointer-events-none absolute -inset-1 rounded-3xl ring-1 ring-aqua/30"
                aria-hidden="true"
              />
            </div>
          )}
        </div>
      </div>

      {/* scroll hint */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-muted/60">
          scroll
        </span>
        <span className="h-8 w-px bg-gradient-to-b from-aqua/50 to-transparent" />
      </div>
    </section>
  );
}
