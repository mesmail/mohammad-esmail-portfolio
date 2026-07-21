import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { ui } from './translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    return localStorage.getItem('me-lang') || 'en';
  });
  const userTouched = useRef(typeof window !== 'undefined' && !!localStorage.getItem('me-lang'));

  useEffect(() => {
    localStorage.setItem('me-lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const setLanguage = useCallback((next) => {
    userTouched.current = true;
    setLang(next);
  }, []);
  const toggle = useCallback(() => {
    userTouched.current = true;
    setLang((p) => (p === 'en' ? 'ar' : 'en'));
  }, []);

  // Apply the site's default language from SiteSettings unless the visitor has
  // already chosen a language this session (their choice wins).
  const syncDefault = useCallback((next) => {
    if (!next || (next !== 'en' && next !== 'ar')) return;
    if (userTouched.current) return;
    setLang(next);
  }, []);

  const value = {
    lang,
    dir: lang === 'ar' ? 'rtl' : 'ltr',
    isAr: lang === 'ar',
    t: ui[lang],
    setLanguage,
    toggle,
    syncDefault
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}