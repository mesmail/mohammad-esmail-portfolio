import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/LanguageContext';
import FederatedNetwork from '@/components/FederatedNetwork';
import ThemeSwitcher from '@/components/ThemeSwitcher';
import { ArrowUpRight, Globe, Palette, LayoutDashboard, ShieldCheck } from 'lucide-react';

const T = {
  en: {
    brand: 'Portfolios',
    nav: 'Sign in',
    title: 'Bilingual portfolios, built in minutes.',
    sub: 'A modern Arabic-first (RTL) portfolio platform. Your own subdomain, a full admin panel, 10 themes, and English/Arabic out of the box.',
    cta: 'Create your portfolio',
    features: [
      { icon: Globe, t: 'Arabic-first & RTL', d: 'True bilingual EN/العربية with instant RTL layout — where the big builders fall short.' },
      { icon: Palette, t: '10 themes', d: 'Switch the whole look instantly; your visitors can pick a theme too.' },
      { icon: LayoutDashboard, t: 'Full admin panel', d: 'Edit every section, reorder, upload photos — no code.' },
      { icon: ShieldCheck, t: 'Your own subdomain', d: 'Publish at you.yourbrand.com; upgrade to a custom domain later.' },
    ],
  },
  ar: {
    brand: 'بورتفوليو',
    nav: 'تسجيل الدخول',
    title: 'بورتفوليو ثنائي اللغة، جاهز خلال دقائق.',
    sub: 'منصة بورتفوليو عربية أولاً (RTL). نطاقك الفرعي الخاص، لوحة تحكم كاملة، ١٠ ثيمات، وعربي/إنجليزي جاهز.',
    cta: 'أنشئ بورتفوليو الآن',
    features: [
      { icon: Globe, t: 'عربي أولاً و RTL', d: 'ثنائية لغة حقيقية عربي/English مع تخطيط RTL فوري — حيث يقصّر المنافسون الكبار.' },
      { icon: Palette, t: '١٠ ثيمات', d: 'بدّل المظهر بالكامل فوراً؛ وزوّارك يختارون ثيمهم أيضاً.' },
      { icon: LayoutDashboard, t: 'لوحة تحكم كاملة', d: 'عدّل كل قسم، أعد الترتيب، ارفع الصور — بلا برمجة.' },
      { icon: ShieldCheck, t: 'نطاقك الفرعي', d: 'انشر على you.yourbrand.com؛ ورقِّ لدومين خاص لاحقاً.' },
    ],
  },
};

export default function Landing() {
  const { lang, toggle } = useLanguage();
  const t = T[lang] || T.en;

  return (
    <div className="min-h-screen bg-ink text-ink-text">
      <header className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-aqua shadow-[0_0_10px_rgb(var(--accent-rgb)/0.7)]" />
          <span className="font-heading text-sm font-semibold">{t.brand}</span>
        </div>
        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <button
            onClick={toggle}
            className="rounded-full border border-hairline px-3 py-1.5 font-mono text-xs transition-colors hover:border-aqua/50 hover:text-aqua"
          >
            {lang === 'en' ? 'ع' : 'EN'}
          </button>
          <Link
            to="/get-started"
            className="rounded-lg border border-hairline px-3 py-1.5 text-sm transition-colors hover:border-aqua/50 hover:text-aqua"
          >
            {t.nav}
          </Link>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-80"><FederatedNetwork /></div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(var(--bg-rgb))_85%)]" />
        <div className="relative mx-auto max-w-3xl px-4 py-28 text-center sm:px-6 sm:py-36">
          <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight sm:text-6xl">{t.title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">{t.sub}</p>
          <Link
            to="/get-started"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-aqua px-6 py-3 text-sm font-semibold text-on-accent transition-colors hover:bg-aqua/90"
          >
            {t.cta}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="rounded-2xl border border-hairline bg-surface/40 p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-ink/60 text-aqua">
                  <Icon size={18} />
                </span>
                <h3 className="mt-4 text-base font-semibold">{f.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{f.d}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
