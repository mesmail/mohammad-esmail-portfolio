import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { ShieldAlert, LogIn, Loader2, Rocket } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { useTenant } from '@/lib/TenantContext';
import { backend } from '@/lib/backend';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import { inputCls } from '@/components/admin/fields';

const Spinner = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-ink">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-hairline border-t-aqua" />
  </div>
);

function Shell({ children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4" dir="ltr">
      <div className="w-full max-w-md rounded-2xl border border-hairline bg-surface/40 p-8 text-center">
        {children}
      </div>
    </div>
  );
}

function EmailPasswordLogin({ signIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await signIn(email, password);
    } catch (err) {
      setError(err?.message || 'Sign in failed.');
      setBusy(false);
    }
  };

  return (
    <Shell>
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-hairline text-aqua">
        <LogIn size={22} />
      </div>
      <h1 className="font-heading text-xl font-bold text-ink-text">Admin sign in</h1>
      <p className="mt-2 text-sm text-ink-muted">Sign in to manage the portfolio content.</p>
      <form onSubmit={submit} className="mt-6 space-y-3 text-start">
        <input
          type="email"
          required
          autoFocus
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputCls}
        />
        <input
          type="password"
          required
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputCls}
        />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button
          type="submit"
          disabled={busy}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-aqua px-5 py-2.5 text-sm font-semibold text-on-accent transition-colors hover:bg-aqua/90 disabled:opacity-60"
        >
          {busy ? <Loader2 size={16} className="animate-spin" /> : <LogIn size={16} />}
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </Shell>
  );
}

export default function AdminGate() {
  const {
    isAuthenticated, isLoadingAuth, authChecked, authError, user,
    checkUserAuth, navigateToLogin, logout, signIn,
  } = useAuth();
  const tenant = useTenant();

  useEffect(() => {
    if (!authChecked && !isLoadingAuth) checkUserAuth();
  }, [authChecked, isLoadingAuth, checkUserAuth]);

  if (isLoadingAuth || !authChecked) return <Spinner />;

  if (authError?.type === 'user_not_registered') return <UserNotRegisteredError />;

  if (!isAuthenticated) {
    // Supabase mode: email/password form. Base44 mode: redirect to hosted login.
    if (typeof signIn === 'function') return <EmailPasswordLogin signIn={signIn} />;
    return (
      <Shell>
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-hairline text-aqua">
          <LogIn size={22} />
        </div>
        <h1 className="font-heading text-xl font-bold text-ink-text">Admin sign in</h1>
        <p className="mt-2 text-sm text-ink-muted">
          Sign in with your Base44 account to manage the portfolio content.
        </p>
        <button
          onClick={() => navigateToLogin()}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-aqua px-5 py-2.5 text-sm font-semibold text-on-accent transition-colors hover:bg-aqua/90"
        >
          <LogIn size={16} />
          Sign in
        </button>
      </Shell>
    );
  }

  if (user?.role !== 'admin') {
    return (
      <Shell>
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-hairline text-red-400">
          <ShieldAlert size={22} />
        </div>
        <h1 className="font-heading text-xl font-bold text-ink-text">Not authorized</h1>
        <p className="mt-2 text-sm text-ink-muted">
          Your account ({user?.email}) is signed in but does not have the <b>admin</b> role for this
          app. Ask the app owner to grant you admin access.
        </p>
        <button
          onClick={() => logout(true)}
          className="mt-6 rounded-lg border border-hairline px-5 py-2.5 text-sm text-ink-muted transition-colors hover:text-ink-text"
        >
          Log out
        </button>
      </Shell>
    );
  }

  // Multi-tenant: the signed-in user must own the site for this subdomain.
  if (tenant.isMultitenant) {
    if (tenant.status === 'missing') {
      return <ClaimSite slug={tenant.slug} onDone={tenant.refresh} />;
    }
    if (tenant.status === 'found' && tenant.site?.owner && tenant.site.owner !== user?.id) {
      return <NotYourSite email={user?.email} slug={tenant.slug} logout={logout} />;
    }
  }

  return <Outlet />;
}

function ClaimSite({ slug, onDone }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const claim = async () => {
    setBusy(true); setError('');
    try {
      await backend.sites.create({ slug, brandName: slug });
      await onDone();
    } catch (err) {
      setError(err?.message || 'Could not set up this site.');
      setBusy(false);
    }
  };
  return (
    <Shell>
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-hairline text-aqua">
        <Rocket size={22} />
      </div>
      <h1 className="font-heading text-xl font-bold text-ink-text">Set up “{slug}”</h1>
      <p className="mt-2 text-sm text-ink-muted">
        Claim this subdomain and start adding your portfolio content.
      </p>
      {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
      <button
        onClick={claim}
        disabled={busy}
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-aqua px-5 py-2.5 text-sm font-semibold text-on-accent transition-colors hover:bg-aqua/90 disabled:opacity-60"
      >
        {busy ? <Loader2 size={16} className="animate-spin" /> : <Rocket size={16} />}
        {busy ? 'Setting up…' : 'Create this site'}
      </button>
    </Shell>
  );
}

function NotYourSite({ email, slug, logout }) {
  return (
    <Shell>
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-hairline text-red-400">
        <ShieldAlert size={22} />
      </div>
      <h1 className="font-heading text-xl font-bold text-ink-text">Not your site</h1>
      <p className="mt-2 text-sm text-ink-muted">
        “{slug}” belongs to another account. You’re signed in as {email}.
      </p>
      <button
        onClick={() => logout(true)}
        className="mt-6 rounded-lg border border-hairline px-5 py-2.5 text-sm text-ink-muted transition-colors hover:text-ink-text"
      >
        Log out
      </button>
    </Shell>
  );
}
