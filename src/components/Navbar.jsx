import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { useSingle, useCollection, loc } from '@/lib/entities';
import ThemeSwitcher from '@/components/ThemeSwitcher';
import { Menu, X } from 'lucide-react';

const LANG_LABELS = { en: 'EN', ar: 'ع', pt: 'PT' };

export default function Navbar() {
  const { t, lang, langs, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  const { data: settings } = useSingle('SiteSettings');
  const { data: profile } = useSingle('Profile');
  const { data: contact } = useSingle('Contact');
  const { data: expertise = [] } = useCollection('ExpertiseGroup');
  const { data: experience = [] } = useCollection('Experience');
  const { data: projects = [] } = useCollection('Project');
  const { data: education = [] } = useCollection('Education');
  const { data: certs = [] } = useCollection('Certification');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  const brand =
    loc(settings, 'siteTitle', lang) || loc(profile, 'fullName', lang) || 'Portfolio';

  const hasContact = !!(contact?.whatsapp || contact?.email || contact?.linkedin || contact?.github || loc(contact, 'message', lang));

  const links = [
    (loc(profile, 'fullName', lang) || loc(profile, 'tagline', lang)) && { id: 'home', key: 'home' },
    loc(profile, 'aboutText', lang) && { id: 'about', key: 'about' },
    expertise.length && { id: 'expertise', key: 'expertise' },
    { id: 'research', key: 'research' },
    experience.length && { id: 'experience', key: 'experience' },
    projects.length && { id: 'projects', key: 'projects' },
    education.length && { id: 'education', key: 'education' },
    certs.length && { id: 'certifications', key: 'certifications' },
    hasContact && { id: 'contact', key: 'contact' },
  ].filter(Boolean);

  const linkIds = links.map((l) => l.id).join(',');
  useEffect(() => {
    const ids = linkIds ? linkIds.split(',') : [];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (els.length === 0) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.25, 0.5, 1] },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [linkIds]);

  const navLabel = (key) => t.nav[key] || t[key]?.title || key;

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
          <span className="inline-block h-2 w-2 rounded-full bg-aqua shadow-[0_0_10px_rgb(var(--accent-rgb)/0.7)]" />
          <span className="font-heading text-sm font-semibold tracking-tight text-ink-text sm:text-base">
            {brand}
          </span>
        </a>

        {/* desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                active === link.id
                  ? 'bg-aqua/15 font-semibold text-aqua'
                  : 'text-ink-muted hover:text-aqua'
              }`}
            >
              {navLabel(link.key)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />

          <div
            className="flex items-center gap-0.5 rounded-full border border-hairline px-1 py-1 font-mono text-xs"
            role="group"
            aria-label="Language"
          >
            {langs.map((l) => (
              <button
                key={l}
                onClick={() => setLanguage(l)}
                aria-pressed={lang === l}
                className={`rounded-full px-2 py-0.5 transition-colors ${
                  lang === l ? 'bg-aqua/15 font-semibold text-aqua' : 'text-ink-muted hover:text-aqua'
                }`}
              >
                {LANG_LABELS[l] || l.toUpperCase()}
              </button>
            ))}
          </div>

          {links.length > 0 && (
            <button
              onClick={() => setOpen((o) => !o)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hairline text-ink-text lg:hidden"
              aria-label={t.nav.menu}
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          )}
        </div>
      </nav>

      {/* mobile menu */}
      {open && links.length > 0 && (
        <div className="border-t border-hairline bg-ink/95 backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={close}
                className="rounded-md px-3 py-3 text-base text-ink-muted transition-colors hover:bg-surface hover:text-aqua"
              >
                {navLabel(link.key)}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
