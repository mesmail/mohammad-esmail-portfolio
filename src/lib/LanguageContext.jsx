import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { ui, LANGS } from './translations';

const LanguageContext = createContext(null);

const RTL_LANGS = ['ar'];
const isValid = (l) => LANGS.includes(l);

// Resolve the initial language: an explicit ?lang= in the URL wins (a dedicated
// Portuguese link such as ?lang=pt lands visitors in Portuguese), then a stored
// choice, then English.
function initialLang() {
  if (typeof window === 'undefined') return 'en';
  try {
    const url = new URLSearchParams(window.location.search).get('lang');
    if (url && isValid(url)) return url;
  } catch { /* ignore */ }
  const stored = localStorage.getItem('me-lang');
  if (stored && isValid(stored)) return stored;
  return 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);
  // Treat an explicit URL ?lang= or a stored choice as the visitor having chosen.
  const userTouched = useRef(
    typeof window !== 'undefined' &&
      (() => {
        try {
          const url = new URLSearchParams(window.location.search).get('lang');
          if (url && isValid(url)) return true;
        } catch { /* ignore */ }
        return !!localStorage.getItem('me-lang');
      })(),
  );

  useEffect(() => {
    localStorage.setItem('me-lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL_LANGS.includes(lang) ? 'rtl' : 'ltr';
  }, [lang]);

  const setLanguage = useCallback((next) => {
    if (!isValid(next)) return;
    userTouched.current = true;
    setLang(next);
  }, []);

  // Cycle through the available languages (used by the compact toggle).
  const toggle = useCallback(() => {
    userTouched.current = true;
    setLang((p) => {
      const i = LANGS.indexOf(p);
      return LANGS[(i + 1) % LANGS.length];
    });
  }, []);

  // Apply the site's default language from SiteSettings unless the visitor has
  // already chosen a language this session (their choice wins).
  const syncDefault = useCallback((next) => {
    if (!isValid(next)) return;
    if (userTouched.current) return;
    setLang(next);
  }, []);

  const dir = RTL_LANGS.includes(lang) ? 'rtl' : 'ltr';

  const value = {
    lang,
    langs: LANGS,
    dir,
    isAr: lang === 'ar',
    t: ui[lang] || ui.en,
    setLanguage,
    toggle,
    syncDefault,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
