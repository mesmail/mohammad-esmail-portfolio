import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const LINKS = [
  { id: 'about', key: 'about' },
  { id: 'expertise', key: 'expertise' },
  { id: 'research', key: 'research' },
  { id: 'experience', key: 'experience' },
  { id: 'projects', key: 'projects' },
  { id: 'contact', key: 'contact' }
];

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-hairline bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row lg:px-8">
        <div className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-aqua" />
          <span className="font-heading text-sm font-semibold text-ink-text">
            Mohammad Esmail
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="text-sm text-ink-muted transition-colors hover:text-aqua"
            >
              {t.nav[l.key]}
            </a>
          ))}
        </nav>

        <p className="font-mono text-xs text-ink-muted/80">{t.footer.rights}</p>
      </div>
    </footer>
  );
}