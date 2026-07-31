import React, { createContext, useState, useContext, useEffect } from 'react';
import { supabase } from '@/lib/backend/supabaseClient';

const AuthContext = createContext();

// Email/password auth via Supabase. A user is treated as admin if their
// metadata `role` is 'admin', or if their email is in VITE_ADMIN_EMAILS (or that
// allowlist is empty — fine for a single-owner site with sign-ups disabled).
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [authError, setAuthError] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  const resolve = (sessionUser) => {
    if (!sessionUser) {
      setUser(null);
      setIsAuthenticated(false);
      return;
    }
    const allow = (import.meta.env.VITE_ADMIN_EMAILS || '')
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);
    const metaRole = sessionUser.app_metadata?.role || sessionUser.user_metadata?.role;
    const email = (sessionUser.email || '').toLowerCase();
    const role = metaRole || (allow.length === 0 || allow.includes(email) ? 'admin' : 'user');
    setUser({ id: sessionUser.id, email: sessionUser.email, role });
    setIsAuthenticated(true);
  };

  useEffect(() => {
    let subscription;
    (async () => {
      if (!supabase) {
        setIsLoadingAuth(false);
        setAuthChecked(true);
        return;
      }
      const { data } = await supabase.auth.getSession();
      resolve(data.session?.user || null);
      setIsLoadingAuth(false);
      setAuthChecked(true);
      const res = supabase.auth.onAuthStateChange((_e, session) => resolve(session?.user || null));
      subscription = res?.data?.subscription;
    })();
    return () => subscription?.unsubscribe?.();
  }, []);

  const checkUserAuth = async () => {
    if (!supabase) return;
    setIsLoadingAuth(true);
    const { data } = await supabase.auth.getSession();
    resolve(data.session?.user || null);
    setIsLoadingAuth(false);
    setAuthChecked(true);
  };

  const signIn = async (email, password) => {
    if (!supabase) throw new Error('Supabase is not configured.');
    setAuthError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    await checkUserAuth();
  };

  const logout = async () => {
    if (supabase) await supabase.auth.signOut();
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      isLoadingAuth,
      isLoadingPublicSettings: false,
      authError,
      authChecked,
      logout,
      checkUserAuth,
      signIn,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
