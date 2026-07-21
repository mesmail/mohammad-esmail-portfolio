import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { ShieldAlert, LogIn } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';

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

export default function AdminGate() {
  const {
    isAuthenticated, isLoadingAuth, authChecked, authError, user,
    checkUserAuth, navigateToLogin, logout,
  } = useAuth();

  useEffect(() => {
    if (!authChecked && !isLoadingAuth) checkUserAuth();
  }, [authChecked, isLoadingAuth, checkUserAuth]);

  if (isLoadingAuth || !authChecked) return <Spinner />;

  if (authError?.type === 'user_not_registered') return <UserNotRegisteredError />;

  if (!isAuthenticated) {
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
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-aqua px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-aqua/90"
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
          app. Ask the app owner to grant you admin access in the Base44 dashboard.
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

  return <Outlet />;
}
