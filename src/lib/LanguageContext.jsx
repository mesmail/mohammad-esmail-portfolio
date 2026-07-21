import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ui } from './translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    return localStorage.getItem('me-lang') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('me-lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const setLanguage = useCallback((next) => setLang(next), []);
  const toggle = useCallback(() => setLang((p) => (p === 'en' ? 'ar' : 'en')), []);

  const value = {
    lang,
    dir: lang === 'ar' ? 'rtl' : 'ltr',
    isAr: lang === 'ar',
    t: ui[lang],
    setLanguage,
    toggle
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