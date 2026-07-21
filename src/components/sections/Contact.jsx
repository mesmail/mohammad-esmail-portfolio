import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import SectionHeading from '@/components/SectionHeading';
import { contactChannels } from '@/lib/translations';
import { MessageCircle, Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react';

const ICONS = {
  whatsapp: MessageCircle,
  email: Mail,
  linkedin: Linkedin,
  github: Github
};

export default function Contact() {
  const { t, isAr } = useLanguage();

  return (
    <section id="contact" className="relative overflow-hidden border-t border-hairline bg-ink py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(94,234,212,0.06),transparent_60%)]" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.contact.label} title={t.contact.title} align="center" />
        <p className="lang-fade mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-ink-muted sm:text-lg">
          {t.contact.subtitle}
        </p>

        <div className="lang-fade mt-12 grid gap-4 sm:grid-cols-2">
          {contactChannels.map((ch) => {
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
                      {isAr ? ch.label_ar : ch.label_en}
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
      </div>
    </section>
  );
}