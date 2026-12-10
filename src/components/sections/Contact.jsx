import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { useSingle, loc } from '@/lib/entities';
import SectionHeading from '@/components/SectionHeading';
import { MessageCircle, Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react';

const CHANNEL_LABELS = {
  whatsapp: { en: 'WhatsApp', ar: 'واتساب', pt: 'WhatsApp' },
  email: { en: 'Email', ar: 'البريد', pt: 'E-mail' },
  linkedin: { en: 'LinkedIn', ar: 'لينكدإن', pt: 'LinkedIn' },
  github: { en: 'GitHub', ar: 'غيت هب', pt: 'GitHub' },
};

const ICONS = { whatsapp: MessageCircle, email: Mail, linkedin: Linkedin, github: Github };

function buildChannels(contact) {
  if (!contact) return [];
  const list = [];
  if (contact.whatsapp) {
    const num = String(contact.whatsapp).replace(/[^\d]/g, '');
    list.push({ type: 'whatsapp', value: `wa.me/${num}`, href: `https://wa.me/${num}` });
  }
  if (contact.email) {
    list.push({ type: 'email', value: contact.email, href: `mailto:${contact.email}` });
  }
  if (contact.linkedin) {
    list.push({ type: 'linkedin', value: contact.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: contact.linkedin });
  }
  if (contact.github) {
    list.push({ type: 'github', value: contact.github.replace(/^https?:\/\/(www\.)?/, ''), href: contact.github });
  }
  return list;
}

export default function Contact() {
  const { t, lang } = useLanguage();
  const { data: contact } = useSingle('Contact');

  const channels = buildChannels(contact);
  const heading = loc(contact, 'heading', lang) || t.contact.title;
  const message = loc(contact, 'message', lang);

  if (channels.length === 0 && !message) return null;

  return (
    <section id="contact" className="relative overflow-hidden border-t border-hairline bg-ink py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(var(--accent-rgb)/0.06),transparent_60%)]" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.contact.label} title={heading} />
        {message && (
          <p className="lang-fade mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-ink-muted sm:text-lg">
            {message}
          </p>
        )}

        {channels.length > 0 && (
          <div className="lang-fade mt-12 grid gap-4 sm:grid-cols-2">
            {channels.map((ch) => {
              const Icon = ICONS[ch.type] || Mail;
              return (
                <a
                  key={ch.type}
                  href={ch.href}
                  target={ch.type === 'email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-hairline bg-surface/40 p-5 transition-all hover:-translate-y-0.5 hover:border-aqua/30"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-ink/60 text-aqua transition-colors group-hover:border-aqua/40">
                      <Icon size={20} />
                    </span>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                        {CHANNEL_LABELS[ch.type][lang] || CHANNEL_LABELS[ch.type].en}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-ink-text">{ch.value}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-ink-muted/40 transition-all group-hover:translate-x-0.5 group-hover:text-aqua rtl:group-hover:-translate-x-0.5 rtl:rotate-180"
                  />
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
