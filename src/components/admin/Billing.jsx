import React, { useEffect, useState } from 'react';
import { CreditCard, Check, Loader2, Sparkles, Globe, Lock } from 'lucide-react';
import { backend, getSiteId, isSupabase, ROOT_DOMAIN } from '@/lib/backend';

const PRO_FEATURES = [
  'Custom domain (map your own domain)',
  'Remove the "Made with" badge',
  'Priority support',
];

function CustomDomain({ site, onSaved }) {
  const [domain, setDomain] = useState(site?.custom_domain || '');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const save = async () => {
    setBusy(true); setMsg(''); setError('');
    try {
      const updated = await backend.sites.setCustomDomain(getSiteId(), domain.trim());
      onSaved?.(updated);
      setMsg('Saved. Point your DNS as shown below, then it goes live.');
    } catch (err) {
      setError(err?.message || 'Could not save the domain.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-4 rounded-2xl border border-hairline bg-surface/40 p-6">
      <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-muted">
        <Globe size={14} /> Custom domain
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <input
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="yourdomain.com"
          className="min-w-0 flex-1 rounded-lg border border-hairline bg-ink/60 px-3 py-2 text-sm text-ink-text outline-none focus:border-aqua/60"
        />
        <button
          onClick={save}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-lg bg-aqua px-4 py-2 text-sm font-semibold text-on-accent transition-colors hover:bg-aqua/90 disabled:opacity-60"
        >
          {busy ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
          Save
        </button>
      </div>
      {msg && <p className="mt-2 text-xs text-aqua">{msg}</p>}
      {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
      <div className="mt-4 rounded-lg border border-hairline bg-ink/50 p-3 font-mono text-[11px] leading-relaxed text-ink-muted">
        <p>DNS: point your domain to this platform —</p>
        <p>· A record → your server IP, or</p>
        <p>· CNAME → {ROOT_DOMAIN || 'your-app-host'}</p>
        <p className="mt-1 text-ink-muted/70">TLS is issued automatically by the host (e.g. Caddy on-demand).</p>
      </div>
    </div>
  );
}

export default function Billing() {
  const [site, setSite] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');

  const params = new URLSearchParams(window.location.search);
  const justPaid = params.get('status') === 'success';

  useEffect(() => {
    let alive = true;
    backend.sites.getBySlug(getSiteId())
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
        ? await backend.billing.startCheckout(getSiteId(), returnUrl)
        : await backend.billing.openPortal(getSiteId(), returnUrl);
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
        <>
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
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-aqua px-4 py-2 text-sm font-semibold text-on-accent transition-colors hover:bg-aqua/90 disabled:opacity-60"
                >
                  {busy === 'checkout' ? <Loader2 size={15} className="animate-spin" /> : <Sparkles size={15} />}
                  Upgrade to Pro
                </button>
              </div>
            )}
          </div>

          {/* custom domain — Pro only */}
          {isPro ? (
            <CustomDomain site={site} onSaved={setSite} />
          ) : (
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-dashed border-hairline bg-surface/20 p-5 text-sm text-ink-muted">
              <Lock size={15} /> Custom domain is a Pro feature.
            </div>
          )}
        </>
      )}
    </div>
  );
}
