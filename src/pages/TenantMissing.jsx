import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { useTenant } from '@/lib/TenantContext';
import { Link } from 'react-router-dom';
import { Rocket } from 'lucide-react';

const T = {
  en: {
    title: 'This site isn’t set up yet',
    body: (slug) => `No portfolio is published at "${slug}" yet.`,
    setup: 'Set it up',
  },
  ar: {
    title: 'هذا الموقع لم يُجهّز بعد',
    body: (slug) => `لا يوجد بورتفوليو منشور على "${slug}" بعد.`,
    setup: 'جهّزه الآن',
  },
};

export default function TenantMissing() {
  const { lang } = useLanguage();
  const { slug } = useTenant();
  const t = T[lang] || T.en;

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4 text-center text-ink-text">
      <div className="max-w-md">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-hairline text-aqua">
          <Rocket size={22} />
        </div>
        <h1 className="font-heading text-2xl font-bold">{t.title}</h1>
        <p className="mt-2 text-sm text-ink-muted">{t.body(slug)}</p>
        <Link
          to="/admin"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-aqua px-5 py-2.5 text-sm font-semibold text-on-accent transition-colors hover:bg-aqua/90"
        >
          {t.setup}
        </Link>
      </div>
    </div>
  );
}
