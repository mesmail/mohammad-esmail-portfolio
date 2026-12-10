import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { researchInterests, researchProfile } from '@/lib/translations';
import SectionHeading from '@/components/SectionHeading';
import { Check, Clock } from 'lucide-react';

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
        <rect x={252} y={150} width="96" height="32" rx="8" fill="none" stroke="var(--border)" />
        <text x={300} y={170} textAnchor="middle" fill="var(--muted)" fontSize="10" fontFamily="monospace">CLOUD / COORDINATOR</text>
      </svg>
    </div>
  );
}

/** A labelled card block used throughout the research profile. */
function Block({ label, children, className = '' }) {
  return (
    <div className={`lang-fade rounded-2xl border border-hairline bg-surface/40 p-6 sm:p-7 ${className}`}>
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-aqua-2">{label}</p>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export default function Research() {
  const { t, lang } = useLanguage();
  const R = t.research;
  const p = researchProfile[lang] || researchProfile.en;
  const interests = researchInterests[lang] || researchInterests.en;

  return (
    <section id="research" className="border-t border-hairline bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={R.label} title={R.title} subtitle={R.intro} />

        {/* Proposed research title + architecture blueprint */}
        <div className="lang-fade mt-12 rounded-2xl border border-aqua/25 bg-surface/60 p-6 backdrop-blur-sm sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-aqua/80">{R.proposalLabel}</p>
          <h3 className="mt-3 font-heading text-2xl font-bold leading-snug text-ink-text sm:text-3xl">
            {R.proposalTitle}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">{R.proposalDesc}</p>
          <Blueprint />
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {/* Background & motivation */}
          <Block label={R.backgroundLabel} className="md:col-span-2">
            <p className="text-base leading-relaxed text-ink-muted">{p.background}</p>
          </Block>

          {/* Problem statement */}
          <Block label={R.problemLabel} className="md:col-span-2 border-aqua/25 bg-aqua/5">
            <p className="text-base font-medium leading-relaxed text-ink-text">{p.problem}</p>
          </Block>

          {/* Objectives */}
          <Block label={R.objectivesLabel}>
            <ol className="space-y-3">
              {p.objectives.map((o, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-aqua/40 font-mono text-[11px] text-aqua">
                    {i + 1}
                  </span>
                  <span>{o}</span>
                </li>
              ))}
            </ol>
          </Block>

          {/* Proposed methodology */}
          <Block label={R.methodologyLabel}>
            <ul className="space-y-3">
              {p.methodology.map((m, i) => (
                <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-aqua/60" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </Block>

          {/* Research questions */}
          <Block label={R.questionsLabel} className="md:col-span-2">
            <p className="-mt-2 mb-4 text-xs italic text-ink-muted/70">{R.questionsNote}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {p.questions.map((q) => (
                <div key={q.id} className="rounded-xl border border-hairline bg-ink/50 p-4">
                  <span className="font-mono text-xs font-bold text-aqua-2">{q.id}</span>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{q.text}</p>
                </div>
              ))}
            </div>
          </Block>

          {/* Expected contributions */}
          <Block label={R.contributionsLabel}>
            <ul className="space-y-3">
              {p.contributions.map((c, i) => (
                <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-aqua-2/70" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </Block>

          {/* Current project status */}
          <Block label={R.statusLabel}>
            <ul className="space-y-3">
              {p.status.map((s, i) => {
                const done = s.state === 'implemented';
                const Icon = done ? Check : Clock;
                return (
                  <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <Icon size={15} className={`mt-0.5 shrink-0 ${done ? 'text-aqua' : 'text-ink-muted/60'}`} />
                    <span className={done ? 'text-ink-text' : 'text-ink-muted'}>
                      <span className={`me-1.5 font-mono text-[10px] uppercase tracking-wider ${done ? 'text-aqua' : 'text-ink-muted/60'}`}>
                        [{done ? R.implementedTag : R.plannedTag}]
                      </span>
                      {s.text}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Block>

          {/* Research technologies */}
          <Block label={R.techLabel} className="md:col-span-2">
            <div className="flex flex-wrap gap-2">
              {p.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="inline-flex items-center rounded-full border border-hairline bg-ink/60 px-3 py-1 font-mono text-xs text-aqua/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Block>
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
      </div>
    </section>
  );
}
