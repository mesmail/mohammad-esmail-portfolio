import React, { useEffect, useState } from 'react';
import { CreditCard, Check, Loader2, Sparkles } from 'lucide-react';
import { backend, SITE_ID, isSupabase } from '@/lib/backend';

const PRO_FEATURES = [
  'Custom domain (map your own domain)',
  'Remove the "Made with" badge',
  'Priority support',
];

export default function Billing() {
  const [site, setSite] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');

  const params = new URLSearchParams(window.location.search);
  const justPaid = params.get('status') === 'success';

  useEffect(() => {
    let alive = true;
    backend.sites.getBySlug(SITE_ID)
      .then((s) => alive && setSite(s))
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, []);

  const plan = site?.plan || 'free';
  const isPro = plan === 'pro';

  const go = async (kind) => {
    setBusy(kind); setError('');
    try {
      const returnUrl = window.location.origin + '/admin/billing';
      const { url } = kind === 'checkout'
        ? await backend.billing.startCheckout(SITE_ID, returnUrl)
        : await backend.billing.openPortal(SITE_ID, returnUrl);
      if (url) window.location.href = url;
      else throw new Error('No billing URL returned.');
    } catch (err) {
      setError(err?.message || 'Billing action failed.');
      setBusy('');
    }
  };

  if (!isSupabase) {
    return (
      <div>
        <h2 className="mb-4 font-heading text-2xl font-bold text-ink-text">Billing</h2>
        <p className="text-sm text-ink-muted">
          Billing is available on the Supabase backend (the SaaS build).
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-2 font-heading text-2xl font-bold text-ink-text">Billing</h2>
      <p className="mb-6 text-sm text-ink-muted">Manage your subscription for this site.</p>

      {justPaid && (
        <p className="mb-4 rounded-lg border border-aqua/30 bg-aqua/10 p-3 text-sm text-ink-text">
          Payment received — your plan will update momentarily.
        </p>
      )}
      {error && <p className="mb-4 text-sm text-red-400">{error}</p>}

      {loading ? (
        <p className="text-sm text-ink-muted">Loading…</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {/* current plan */}
          <div className="rounded-2xl border border-hairline bg-surface/40 p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">Current plan</p>
            <p className="mt-2 flex items-center gap-2 font-heading text-xl font-bold text-ink-text">
              {isPro ? <Sparkles size={18} className="text-aqua" /> : <CreditCard size={18} />}
              {isPro ? 'Pro' : 'Free'}
            </p>
            {site?.current_period_end && (
              <p className="mt-2 text-xs text-ink-muted">
                Renews {new Date(site.current_period_end).toLocaleDateString()}
              </p>
            )}
            {isPro && (
              <button
                onClick={() => go('portal')}
                disabled={!!busy}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-hairline px-4 py-2 text-sm text-ink-text transition-colors hover:border-aqua/50 disabled:opacity-60"
              >
                {busy === 'portal' ? <Loader2 size={15} className="animate-spin" /> : <CreditCard size={15} />}
                Manage billing
              </button>
            )}
          </div>

          {/* upgrade */}
          {!isPro && (
            <div className="rounded-2xl border border-aqua/30 bg-surface/40 p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-aqua/80">Upgrade</p>
              <p className="mt-2 font-heading text-xl font-bold text-ink-text">Pro</p>
              <ul className="mt-4 space-y-2">
                {PRO_FEATURES.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-ink-muted">
                    <Check size={15} className="mt-0.5 shrink-0 text-aqua" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => go('checkout')}
                disabled={!!busy}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-aqua px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-aqua/90 disabled:opacity-60"
              >
                {busy === 'checkout' ? <Loader2 size={15} className="animate-spin" /> : <Sparkles size={15} />}
                Upgrade to Pro
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
