import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { ExternalLink } from 'lucide-react';

const text = {
  en: { caption: 'Original certificate', open: 'View certificate' },
  ar: { caption: 'الشهادة الأصلية', open: 'عرض الشهادة' },
};

/** A certificate hung in a framed mat, like a wall certificate. */
export default function CertificateFrame({ src, caption }) {
  const { lang } = useLanguage();
  const c = text[lang] || text.en;
  const label = caption || c.caption;

  return (
    <figure className="mt-8 flex w-full flex-col items-center">
      {/* nail + hanging wire */}
      <div className="h-2.5 w-2.5 rounded-full bg-ink-muted shadow-md" />
      <div className="-mt-0.5 h-5 w-20 border-x border-t border-ink-muted/50 [clip-path:polygon(50%_0,100%_100%,0_100%)]" />

      {/* frame */}
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={c.open}
        className="group relative block w-full rounded-sm bg-gradient-to-br from-aqua via-aqua-2 to-aqua p-2.5 shadow-2xl shadow-black/30 transition-transform duration-300 hover:-translate-y-1 sm:p-3"
      >
        <div className="bg-surface p-3 shadow-inner sm:p-4">
          <div className="relative aspect-[1.4/1] w-full overflow-hidden bg-ink shadow-[inset_0_0_12px_rgba(0,0,0,0.25)]">
            <img src={src} alt={label} className="h-full w-full object-contain" />
          </div>
        </div>
      </a>

      <figcaption className="mt-4 text-center text-xs text-ink-muted sm:text-sm">
        {label}
        <a
          href={src}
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