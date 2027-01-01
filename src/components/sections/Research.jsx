import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { researchInterests } from '@/lib/translations';
import SectionHeading from '@/components/SectionHeading';
import { Sparkles, Github } from 'lucide-react';

const PROTOTYPE_REPO = 'https://github.com/mesmail/federated-edge-ai';

function Blueprint() {
  // Decorative federated edge-AI architecture. Colors track the active theme.
  return (
    <div className="mt-8 rounded-xl border border-hairline bg-ink/60 p-6">
      <svg viewBox="0 0 600 200" className="w-full" role="img" aria-label="Federated edge AI architecture">
        {[40, 160, 280, 400, 520].map((x, i) => (
          <g key={i}>
            <line x1={x} y1={40} x2={300} y2={100} stroke="var(--accent)" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="4 4" />
            <rect x={x - 24} y={24} width="48" height="32" rx="6" fill="none" stroke="var(--border)" />
            <circle cx={x} cy={40} r="3" fill="var(--accent)" fillOpacity="0.7" />
            <text x={x} y={74} textAnchor="middle" fill="var(--muted)" fontSize="9" fontFamily="monospace">ESP32-{i + 1}</text>
          </g>
        ))}
        <circle cx={300} cy={100} r="16" fill="var(--panel)" stroke="var(--accent)" strokeWidth="1.5" />
        <circle cx={300} cy={100} r="26" fill="none" stroke="var(--accent)" strokeOpacity="0.2" />
        <text x={300} y={104} textAnchor="middle" fill="var(--accent)" fontSize="9" fontFamily="monospace">AGG</text>
        <line x1={300} y1={116} x2={300} y2={150} stroke="var(--accent2)" strokeOpacity="0.3" strokeDasharray="4 4" />
        <rect x={205} y={150} width="190" height="32" rx="8" fill="none" stroke="var(--border)" />
        <text x={300} y={170} textAnchor="middle" fill="var(--muted)" fontSize="9" fontFamily="monospace">CLOUD / COORDINATOR</text>
      </svg>
    </div>
  );
}

export default function Research() {
  const { t, lang } = useLanguage();
  const R = t.research;
  const interests = researchInterests[lang] || researchInterests.en;

  return (
    <section id="research" className="scroll-mt-20 border-t border-hairline bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={R.label} title={R.title} subtitle={R.intro} />

        {/* Research proposal + architecture blueprint */}
        <div className="lang-fade mt-12 rounded-2xl border border-aqua/25 bg-surface/60 p-6 backdrop-blur-sm sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-aqua/80">{R.proposalLabel}</p>
          <h3 className="mt-3 font-heading text-2xl font-bold leading-snug text-ink-text sm:text-3xl">
            {R.proposalTitle}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">{R.proposalDesc}</p>
          <Blueprint />
          {R.stageNote && (
            <p className="mt-6 text-xs italic text-ink-muted/70">{R.stageNote}</p>
          )}
          <div className="mt-6">
            <a
              href={PROTOTYPE_REPO}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-aqua/40 bg-aqua/10 px-5 py-2.5 text-sm font-semibold text-aqua transition-colors hover:bg-aqua/20"
            >
              <Github size={16} />
              {R.prototypeLabel}
            </a>
          </div>
        </div>

        {/* Research interests */}
        {interests.length > 0 && (
          <div className="lang-fade mt-10 text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-aqua-2">
              {R.interestsLabel}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {interests.map((tag, i) => (
                <span
                  key={i}
                  className="rounded-full border border-hairline bg-surface/50 px-3.5 py-1.5 text-sm text-ink-muted transition-colors hover:border-aqua/40 hover:text-aqua"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Open-to line */}
        {R.openLine && (
          <div className="lang-fade mt-8 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-aqua/30 bg-aqua/10 px-4 py-1.5 text-sm font-medium text-aqua">
              <Sparkles size={14} />
              {R.openLine}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
