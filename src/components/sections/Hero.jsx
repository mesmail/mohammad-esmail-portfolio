import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import FederatedNetwork from '@/components/FederatedNetwork';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* background gradient + network */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink to-[#0c121d]" />
      <div className="absolute inset-0 opacity-90">
        <FederatedNetwork />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#0A0E16_85%)]" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* status pill */}
          <div className="lang-fade mb-6 inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface/60 px-4 py-1.5 backdrop-blur-sm">
            <span className="status-pulse inline-block h-2 w-2 rounded-full bg-green-400" />
            <span className="font-mono text-xs text-ink-muted">{t.hero.available}</span>
          </div>

          <h1 className="lang-fade font-heading text-5xl font-bold leading-[1.05] tracking-tight text-ink-text sm:text-6xl md:text-7xl">
            Mohammad Esmail
          </h1>

          <p className="lang-fade mt-5 max-w-2xl text-xl font-medium text-aqua sm:text-2xl">
            {t.hero.tagline}
          </p>

          <p className="lang-fade mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {t.hero.subline}
          </p>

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

          {/* stats */}
          <div className="lang-fade mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-hairline pt-6">
            {t.hero.stats.map((s, i) => (
              <div key={i} className="flex flex-col">
                <span className="font-heading text-2xl font-bold text-ink-text sm:text-3xl">
                  {s.value}
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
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