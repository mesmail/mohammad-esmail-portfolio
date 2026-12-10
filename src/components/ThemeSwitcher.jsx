import React, { useEffect, useRef, useState } from 'react';
import { Palette, Check } from 'lucide-react';
import { THEMES, DARK_THEMES, LIGHT_THEMES } from '@/lib/themes';
import { useTheme } from '@/lib/ThemeContext';
import { useLanguage } from '@/lib/LanguageContext';

const LABELS = {
  en: { title: 'Theme', dark: 'Dark', light: 'Light' },
  ar: { title: 'المظهر', dark: 'داكن', light: 'فاتح' },
  pt: { title: 'Tema', dark: 'Escuro', light: 'Claro' },
};

function Swatch({ themeKey, active, onSelect }) {
  const { vars, name } = THEMES[themeKey];
  return (
    <button
      type="button"
      onClick={() => onSelect(themeKey)}
      title={name}
      aria-label={name}
      aria-pressed={active}
      className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition-transform hover:scale-110 ${
        active ? 'border-aqua' : 'border-hairline'
      }`}
      style={{ background: vars.panel }}
    >
      <span className="h-5 w-5 rounded-full" style={{ background: vars.accent }} />
      {active && (
        <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full" style={{ background: vars.accent }}>
          <Check size={9} style={{ color: vars.bg }} />
        </span>
      )}
    </button>
  );
}

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const L = LABELS[lang] || LABELS.en;

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const select = (key) => setTheme(key);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline text-ink-text transition-colors hover:border-aqua/50 hover:text-aqua"
        aria-label={L.title}
        aria-haspopup="true"
        aria-expanded={open}
      >
        <Palette size={15} />
      </button>

      {open && (
        <div className="absolute end-0 z-50 mt-2 w-56 rounded-xl border border-hairline bg-ink/95 p-3 shadow-xl backdrop-blur-xl">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-ink-muted/70">{L.dark}</p>
          <div className="flex flex-wrap gap-2">
            {DARK_THEMES.map((k) => (
              <Swatch key={k} themeKey={k} active={theme === k} onSelect={select} />
            ))}
          </div>
          <p className="mb-2 mt-3 font-mono text-[10px] uppercase tracking-wider text-ink-muted/70">{L.light}</p>
          <div className="flex flex-wrap gap-2">
            {LIGHT_THEMES.map((k) => (
              <Swatch key={k} themeKey={k} active={theme === k} onSelect={select} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
