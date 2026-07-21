import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import SectionHeading from '@/components/SectionHeading';
import { researchInterests } from '@/lib/translations';
import { FileText, Cpu, Shield, Network } from 'lucide-react';

const PILLARS = [
  { icon: Cpu, key: 'tinyml' },
  { icon: Network, key: 'federated' },
  { icon: Shield, key: 'privacy' },
  { icon: FileText, key: 'mqtt' }
];

const PILLAR_LABELS = {
  en: { tinyml: 'TinyML', federated: 'Federated Learning', privacy: 'Privacy-Preserving', mqtt: 'MQTT over TLS' },
  ar: { tinyml: 'TinyML', federated: 'التعلّم الفيدرالي', privacy: 'صون الخصوصية', mqtt: 'MQTT عبر TLS' }
};

export default function Research() {
  const { t, lang } = useLanguage();
  const labels = PILLAR_LABELS[lang];

  return (
    <section id="research" className="border-t border-hairline bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.research.label} title={t.research.title} align="center" />

        <p className="lang-fade mt-8 text-center text-lg leading-relaxed text-ink-muted">
          {t.research.intro}
        </p>

        {/* proposal card */}
        <div className="lang-fade mt-12 rounded-2xl border border-aqua/20 bg-surface/60 p-6 backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            {PILLARS.map(({ icon: Icon, key }) => (
              <span
                key={key}
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-ink/60 px-3 py-1 font-mono text-xs text-aqua/90"
              >
                <Icon size={13} />
                {labels[key]}
              </span>
            ))}
          </div>

          <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-aqua/70">
            {t.research.proposalLabel}
          </p>
          <h3 className="mt-3 text-xl font-semibold leading-snug text-ink-text sm:text-2xl">
            {t.research.proposalTitle}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            {t.research.proposalDesc}
          </p>

          {/* blueprint diagram */}
          <div className="mt-8 rounded-xl border border-hairline bg-ink/60 p-6">
            <svg viewBox="0 0 600 200" className="w-full" role="img" aria-label="Federated edge AI architecture">
              {/* edge nodes */}
              {[40, 160, 280, 400, 520].map((x, i) => (
                <g key={i}>
                  <line x1={x} y1={40} x2={300} y2={100} stroke="#5EEAD4" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="4 4" />
                  <rect x={x - 24} y={24} width="48" height="32" rx="6" fill="none" stroke="#1F2A3C" />
                  <circle cx={x} cy={40} r="3" fill="#5EEAD4" fillOpacity="0.7" />
                  <text x={x} y={74} textAnchor="middle" fill="#7E8CA0" fontSize="9" fontFamily="monospace">ESP32-{i + 1}</text>
                </g>
              ))}
              {/* aggregator */}
              <circle cx={300} cy={100} r="16" fill="#111826" stroke="#5EEAD4" strokeWidth="1.5" />
              <circle cx={300} cy={100} r="26" fill="none" stroke="#5EEAD4" strokeOpacity="0.2" />
              <text x={300} y={104} textAnchor="middle" fill="#5EEAD4" fontSize="9" fontFamily="monospace">AGG</text>
              {/* cloud */}
              <line x1={300} y1={116} x2={300} y2={150} stroke="#4C7DF0" strokeOpacity="0.3" strokeDasharray="4 4" />
              <rect x={252} y={150} width="96" height="32" rx="8" fill="none" stroke="#1F2A3C" />
              <text x={300} y={170} textAnchor="middle" fill="#7E8CA0" fontSize="10" fontFamily="monospace">CLOUD / COORDINATOR</text>
            </svg>
          </div>
        </div>

        {/* interests */}
        <div className="lang-fade mt-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-aqua/70">
            {t.research.interestsLabel}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {researchInterests[lang].map((tag, i) => (
              <span
                key={i}
                className="rounded-full border border-hairline bg-surface/50 px-3 py-1.5 text-sm text-ink-muted transition-colors hover:border-aqua/40 hover:text-aqua"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}