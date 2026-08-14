import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { useSingle, useCollection, loc } from '@/lib/entities';
import FederatedNetwork from '@/components/FederatedNetwork';
import { ArrowUpRight, FolderGit2, Star, MessageCircle, Mail, Linkedin, Github, FileDown } from 'lucide-react';

const ICONS = { whatsapp: MessageCircle, email: Mail, linkedin: Linkedin, github: Github };

function socialLinks(contact) {
  if (!contact) return [];
  const out = [];
  if (contact.linkedin) out.push({ type: 'linkedin', label: 'LinkedIn', href: contact.linkedin });
  if (contact.github) out.push({ type: 'github', label: 'GitHub', href: contact.github });
  if (contact.email) out.push({ type: 'email', label: 'Email', href: `mailto:${contact.email}` });
  if (contact.whatsapp) {
    const n = String(contact.whatsapp).replace(/[^\d]/g, '');
    out.push({ type: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/${n}` });
  }
  return out;
}

export default function Hero() {
  const { t, lang } = useLanguage();
  const { data: profile } = useSingle('Profile');
  const { data: stats = [] } = useCollection('Stat');
  const { data: contact } = useSingle('Contact');

  const name = loc(profile, 'fullName', lang);
  const tagline = loc(profile, 'tagline', lang);
  const subline = loc(profile, 'subline', lang);
  const status = loc(profile, 'statusLabel', lang) || t.hero.available;
  const photo = profile?.profileImageUrl;
  const cv = profile?.cvUrl;
  const links = socialLinks(contact);

  if (!name && !tagline && stats.length === 0) return null;

  // Highlight the last word of the name in the accent color.
  const words = (name || '').trim().split(/\s+/);
  const first = words.slice(0, -1).join(' ');
  const last = words.length > 1 ? words[words.length - 1] : '';

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink to-surface/40" />
      <div className="absolute inset-0 opacity-90"><FederatedNetwork /></div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgb(var(--bg-rgb))_88%)]" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse items-center gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          {/* text column */}
          <div className="w-full max-w-2xl text-center lg:text-start">
            {profile?.availabilityOn && (
              <div className="lang-fade mb-6 inline-flex items-center gap-2 rounded-full border border-aqua/40 bg-aqua/10 px-4 py-1.5">
                <Star size={13} className="text-aqua" fill="currentColor" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-aqua">{status}</span>
              </div>
            )}

            <h1 className="lang-fade font-heading text-5xl font-bold leading-[1.05] tracking-tight text-ink-text sm:text-6xl md:text-7xl">
              {last ? <>{first} <span className="text-aqua">{last}</span></> : name}
            </h1>

            {tagline && (
              <p className="lang-fade mt-5 text-xl font-medium text-ink-text/90 sm:text-2xl">{tagline}</p>
            )}
            {subline && (
              <p className="lang-fade mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">{subline}</p>
            )}

            <div className="lang-fade mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-xl bg-aqua px-5 py-3 text-sm font-semibold text-on-accent transition-colors hover:bg-aqua/90">
                {t.hero.ctaContact}
                <ArrowUpRight size={16} />
              </a>
              <a href="#projects" className="inline-flex items-center gap-2 rounded-xl border border-hairline bg-surface/50 px-5 py-3 text-sm font-semibold text-ink-text backdrop-blur-sm transition-colors hover:border-aqua/40 hover:text-aqua">
                <FolderGit2 size={16} />
                {t.hero.ctaProjects}
              </a>
              {cv && (
                <a
                  href={cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-hairline bg-surface/50 px-5 py-3 text-sm font-semibold text-ink-text backdrop-blur-sm transition-colors hover:border-aqua/40 hover:text-aqua"
                >
                  <FileDown size={16} />
                  {t.hero.ctaCV}
                </a>
              )}
            </div>

            {stats.length > 0 && (
              <div className="lang-fade mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.id} className="rounded-xl border border-hairline bg-surface/40 px-4 py-4 text-center">
                    <div className="font-heading text-2xl font-bold text-aqua sm:text-3xl">{s.value}</div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {loc(s, 'label', lang)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* portrait + social */}
          {(photo || links.length > 0) && (
            <div className="lang-fade flex shrink-0 flex-col items-center gap-6">
              {photo && (
                <div className="relative rounded-full p-1.5" style={{ background: 'linear-gradient(135deg, rgb(var(--accent-rgb)), rgb(var(--accent2-rgb)))' }}>
                  <img
                    src={photo}
                    alt={name || 'Profile photo'}
                    loading="eager"
                    className="h-56 w-56 rounded-full border-4 border-ink object-cover object-center sm:h-64 sm:w-64 lg:h-72 lg:w-72"
                  />
                </div>
              )}
              {links.length > 0 && (
                <div className="flex max-w-xs flex-wrap justify-center gap-2">
                  {links.map((l) => {
                    const Icon = ICONS[l.type] || Mail;
                    return (
                      <a
                        key={l.type}
                        href={l.href}
                        target={l.type === 'email' ? undefined : '_blank'}
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface/50 px-3.5 py-1.5 text-xs font-medium text-ink-text transition-colors hover:border-aqua/50 hover:text-aqua"
                      >
                        <Icon size={13} />
                        {l.label}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-muted/60">scroll</span>
        <span className="h-8 w-px bg-gradient-to-b from-aqua/50 to-transparent" />
      </div>
    </section>
  );
}
