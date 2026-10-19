import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { ExternalLink } from 'lucide-react';

const CERT_URL =
  'https://media.base44.com/images/public/6a5f6b524c2487eccb7a01c8/4f6e564a3_SunderlandCertificate.png';

const text = {
  en: { caption: 'BSc Computer Systems Engineering — University of Sunderland, June 2011', open: 'View certificate' },
  ar: { caption: 'بكالوريوس هندسة أنظمة الحاسوب — جامعة سندرلاند، يونيو 2011', open: 'عرض الشهادة' },
};

/** Degree certificate hung in a framed mat, like a wall certificate. */
export default function CertificateFrame() {
  const { lang } = useLanguage();
  const c = text[lang] || text.en;

  return (
    <figure className="mt-8 flex w-full flex-col items-center">
      {/* nail + hanging wire */}
      <div className="h-2.5 w-2.5 rounded-full bg-ink-muted shadow-md" />
      <div className="-mt-0.5 h-5 w-20 border-x border-t border-ink-muted/50 [clip-path:polygon(50%_0,100%_100%,0_100%)]" />

      {/* frame */}
      <a
        href={CERT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={c.open}
        className="group relative block w-full rounded-sm bg-gradient-to-br from-aqua via-aqua-2 to-aqua p-2.5 shadow-2xl shadow-black/30 transition-transform duration-300 hover:-translate-y-1 sm:p-3"
      >
        <div className="bg-surface p-3 shadow-inner sm:p-4">
          <div className="relative aspect-[1.4/1] w-full overflow-hidden bg-ink shadow-[inset_0_0_12px_rgba(0,0,0,0.25)]">
            <img
              src={CERT_URL}
              alt={c.caption}
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </a>

      <figcaption className="mt-4 text-center text-xs text-ink-muted sm:text-sm">
        {c.caption}
        <a
          href={CERT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1.5 flex items-center justify-center gap-1.5 font-semibold text-aqua hover:underline"
        >
          {c.open} <ExternalLink size={13} />
        </a>
      </figcaption>
    </figure>
  );
}