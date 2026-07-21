import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'expertise', key: 'expertise' },
  { id: 'research', key: 'research' },
  { id: 'experience', key: 'experience' },
  { id: 'projects', key: 'projects' },
  { id: 'education', key: 'education' },
  { id: 'contact', key: 'contact' }
];

export default function Navbar() {
  const { t, lang, toggle, isAr } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-hairline bg-ink/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="group flex items-center gap-2" onClick={close}>
          <span className="inline-block h-2 w-2 rounded-full bg-aqua shadow-[0_0_10px_rgba(94,234,212,0.7)]" />
          <span className="font-heading text-sm font-semibold tracking-tight text-ink-text sm:text-base">
            Mohammad Esmail
          </span>
        </a>

        {/* desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="rounded-md px-3 py-2 text-sm text-ink-muted transition-colors hover:text-aqua"
            >
              {t.nav[link.key]}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            className="flex items-center gap-1.5 rounded-full border border-hairline px-3 py-1.5 font-mono text-xs text-ink-text transition-colors hover:border-aqua/50 hover:text-aqua"
            aria-label="Toggle language"
          >
            <span className={lang === 'en' ? 'text-aqua' : 'text-ink-muted'}>EN</span>
            <span className="text-ink-muted/50">/</span>
            <span className={lang === 'ar' ? 'text-aqua' : 'text-ink-muted'}>ع</span>
          </button>

          <button
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hairline text-ink-text lg:hidden"
            aria-label={t.nav.menu}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* mobile menu */}
      {open && (
        <div className="border-t border-hairline bg-ink/95 backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={close}
                className="rounded-md px-3 py-3 text-base text-ink-muted transition-colors hover:bg-surface hover:text-aqua"
              >
                {t.nav[link.key]}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}