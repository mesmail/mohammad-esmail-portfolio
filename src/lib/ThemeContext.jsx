import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { THEMES, DEFAULT_THEME, applyTheme } from './themes';

const ThemeContext = createContext(null);
const STORAGE_KEY = 'me-theme';

function readStored() {
  if (typeof window === 'undefined') return null;
  const v = localStorage.getItem(STORAGE_KEY);
  return v && THEMES[v] ? v : null;
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => readStored() || DEFAULT_THEME);
  const userTouched = useRef(!!readStored());

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Explicit theme change (admin picker or viewer choice) — persist locally.
  const setTheme = useCallback((key) => {
    if (!THEMES[key]) return;
    userTouched.current = true;
    localStorage.setItem(STORAGE_KEY, key);
    setThemeState(key);
  }, []);

  // Apply the site's saved default from SiteSettings, unless the viewer has
  // already picked a theme this session (localStorage wins for their session).
  const syncFromSettings = useCallback((dbTheme) => {
    if (!dbTheme || !THEMES[dbTheme]) return;
    if (userTouched.current) return;
    setThemeState(dbTheme);
  }, []);

  const value = {
    theme,
    themeMeta: THEMES[theme] || THEMES[DEFAULT_THEME],
    isLight: (THEMES[theme] || THEMES[DEFAULT_THEME]).group === 'light',
    setTheme,
    syncFromSettings,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
}
