import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { ExternalLink } from 'lucide-react';

const CERT_URL =
  'https://media.base44.com/files/public/6a5f6b524c2487eccb7a01c8/572cdf376_CertifactesTranscripts1.pdf';

const text = {
  en: { caption: 'BSc Computer Systems Engineering — University of Sunderland, June 2011', open: 'Open full certificate' },
  ar: { caption: 'بكالوريوس هندسة أنظمة الحاسوب — جامعة سندرلاند، يونيو 2011', open: 'عرض الشهادة كاملة' },
};

/** Degree certificate hung in a framed mat, like a wall certificate. */
export default function CertificateFrame() {
  const { lang } = useLanguage();
  const c = text[lang] || text.en;

  return (
    <figure className="mx-auto mt-12 flex w-full max-w-xs flex-col items-center sm:max-w-sm">
      {/* nail + hanging wire */}
      <div className="h-3 w-3 rounded-full bg-ink-muted shadow-md" />
      <div className="-mt-1 h-6 w-24 border-x border-t border-ink-muted/50 [clip-path:polygon(50%_0,100%_100%,0_100%)]" />

      {/* frame */}
      <a
        href={CERT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={c.open}
        className="group relative block w-full rounded-sm bg-gradient-to-br from-aqua via-aqua-2 to-aqua p-3 shadow-2xl shadow-black/30 transition-transform duration-300 hover:-translate-y-1"
      >
        <div className="bg-surface p-4 shadow-inner">
          <div className="relative aspect-[3/4] overflow-hidden bg-ink shadow-[inset_0_0_12px_rgba(0,0,0,0.25)]">
            <span className="absolute inset-0 flex items-center justify-center px-4 text-center text-sm text-ink-muted">
              {c.open}
            </span>
            <object
              data={`${CERT_URL}#page=1&toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
              type="application/pdf"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            />
          </div>
        </div>
      </a>

      <figcaption className="mt-5 text-center text-sm text-ink-muted">
        {c.caption}
        <a
          href={CERT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 flex items-center justify-center gap-1.5 font-semibold text-aqua hover:underline"
        >
          {c.open} <ExternalLink size={14} />
        </a>
      </figcaption>
    </figure>
  );
}