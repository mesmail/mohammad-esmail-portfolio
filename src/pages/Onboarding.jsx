import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { supabase } from '@/lib/backend/supabaseClient';
import { backend } from '@/lib/backend';
import { tenantUrl } from '@/lib/backend/config';
import { inputCls } from '@/components/admin/fields';

const T = {
  en: {
    title: 'Create your portfolio', brand: 'Brand / display name', slug: 'Subdomain',
    email: 'Email', password: 'Password', submit: 'Create & continue',
    have: 'Already have one? Sign in on your subdomain.',
    confirm: 'Account created — check your email to confirm, then open your subdomain to sign in.',
    slugHint: 'letters, numbers and hyphens only',
  },
  ar: {
    title: 'أنشئ بورتفوليو الخاص بك', brand: 'اسم العلامة / الاسم الظاهر', slug: 'النطاق الفرعي',
    email: 'البريد الإلكتروني', password: 'كلمة المرور', submit: 'أنشئ وتابع',
    have: 'لديك حساب؟ سجّل الدخول من نطاقك الفرعي.',
    confirm: 'تم إنشاء الحساب — أكّد بريدك ثم افتح نطاقك الفرعي لتسجيل الدخول.',
    slugHint: 'حروف وأرقام وشرطات فقط',
  },
};

const cleanSlug = (s) => s.toLowerCase().trim().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');

export default function Onboarding() {
  const { lang } = useLanguage();
  const t = T[lang] || T.en;
  const [form, setForm] = useState({ brandName: '', slug: '', email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    const slug = cleanSlug(form.slug);
    if (!slug) { setError('Please choose a valid subdomain.'); return; }
    if (!supabase) { setError('Signup is not configured.'); return; }

    setBusy(true); setError(''); setNotice('');
    try {
      let { data: signUp, error: suErr } = await supabase.auth.signUp({
        email: form.email, password: form.password,
      });
      if (suErr && /already/i.test(suErr.message)) {
        const { error: siErr } = await supabase.auth.signInWithPassword({
          email: form.email, password: form.password,
        });
        if (siErr) throw siErr;
      } else if (suErr) {
        throw suErr;
      }

      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) {
        // Email confirmation is required before a session exists.
        setNotice(t.confirm);
        setBusy(false);
        return;
      }

      await backend.sites.create({
        slug,
        brandName: form.brandName || slug,
        defaultLang: lang,
      });
      window.location.href = `${tenantUrl(slug)}/admin`;
    } catch (err) {
      setError(err?.message || 'Something went wrong.');
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4 text-ink-text">
      <div className="w-full max-w-md rounded-2xl border border-hairline bg-surface/40 p-8">
        <Link to="/" className="font-mono text-xs text-ink-muted hover:text-aqua">← home</Link>
        <h1 className="mt-4 font-heading text-2xl font-bold">{t.title}</h1>

        {notice ? (
          <p className="mt-6 rounded-lg border border-aqua/30 bg-aqua/10 p-4 text-sm text-ink-text">{notice}</p>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-3">
            <div>
              <label className="mb-1 block text-sm text-ink-muted">{t.brand}</label>
              <input className={inputCls} value={form.brandName} onChange={(e) => set('brandName', e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm text-ink-muted">{t.slug}</label>
              <input
                className={inputCls}
                required
                placeholder="e.g. ali"
                value={form.slug}
                onChange={(e) => set('slug', e.target.value)}
              />
              <p className="mt-1 font-mono text-[11px] text-ink-muted/70">{cleanSlug(form.slug) || 'you'}.… · {t.slugHint}</p>
            </div>
            <div>
              <label className="mb-1 block text-sm text-ink-muted">{t.email}</label>
              <input type="email" required className={inputCls} value={form.email} onChange={(e) => set('email', e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm text-ink-muted">{t.password}</label>
              <input type="password" required className={inputCls} value={form.password} onChange={(e) => set('password', e.target.value)} />
            </div>
            {error && <p className="text-sm text-red-400">{error}</p>}
            <button
              type="submit"
              disabled={busy}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-aqua px-5 py-2.5 text-sm font-semibold text-on-accent transition-colors hover:bg-aqua/90 disabled:opacity-60"
            >
              {busy ? <Loader2 size={16} className="animate-spin" /> : <ArrowUpRight size={16} />}
              {busy ? '…' : t.submit}
            </button>
            <p className="pt-1 text-center text-xs text-ink-muted">{t.have}</p>
          </form>
        )}
      </div>
    </div>
  );
}
