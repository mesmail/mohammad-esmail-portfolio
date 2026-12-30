import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { ui, LANGS } from './translations';

const LanguageContext = createContext(null);

const RTL_LANGS = ['ar'];
const isValid = (l) => LANGS.includes(l);

// Per-language document title & meta description, kept accurate to the academic
// positioning (seeking — not holding — a Master's) in every language.
const META = {
  en: {
    title: "Mohammad Esmail — Embedded AI & IoT Engineer | Prospective Master's Researcher",
    desc: "Embedded AI & IoT engineer with 20+ years in firmware, embedded systems and IoT, seeking a Master's research opportunity in Federated Learning, TinyML and Edge AI.",
    locale: 'en_US',
  },
  ar: {
    title: 'محمد إسماعيل — مهندس ذكاء اصطناعي مُدمَج وإنترنت الأشياء | باحث ماجستير مُحتمَل',
    desc: 'مهندس ذكاء اصطناعي مُدمَج وإنترنت الأشياء بخبرة تتجاوز 20 عامًا، يسعى للحصول على فرصة بحثية لدرجة الماجستير في التعلّم الموحّد (Federated Learning) وTinyML والذكاء الاصطناعي على الحافة.',
    locale: 'ar_AR',
  },
  pt: {
    title: 'Mohammad Esmail — Engenheiro de IA Embarcada e IoT | Futuro Pesquisador de Mestrado',
    desc: 'Engenheiro de IA embarcada e IoT com mais de 20 anos de experiência, em busca de uma oportunidade de pesquisa de mestrado em Aprendizado Federado, TinyML e IA de Borda.',
    locale: 'pt_BR',
  },
};

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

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
    try { localStorage.setItem('me-lang', lang); } catch { /* ignore */ }
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL_LANGS.includes(lang) ? 'rtl' : 'ltr';
    const m = META[lang] || META.en;
    document.title = m.title;
    setMeta('meta[name="description"]', 'content', m.desc);
    setMeta('meta[property="og:title"]', 'content', m.title);
    setMeta('meta[property="og:description"]', 'content', m.desc);
    setMeta('meta[property="og:locale"]', 'content', m.locale);
    setMeta('meta[name="twitter:title"]', 'content', m.title);
    setMeta('meta[name="twitter:description"]', 'content', m.desc);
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
