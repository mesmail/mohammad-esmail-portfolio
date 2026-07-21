import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { THEMES, DARK_THEMES, LIGHT_THEMES } from '@/lib/themes';
import { useTheme } from '@/lib/ThemeContext';
import { useUpsertSingle } from '@/lib/entities';

function Swatch({ themeKey, active, onSelect }) {
  const theme = THEMES[themeKey];
  const { vars } = theme;
  return (
    <button
      type="button"
      onClick={() => onSelect(themeKey)}
      className={`group relative overflow-hidden rounded-xl border p-3 text-left transition-all ${
        active ? 'border-aqua ring-2 ring-aqua/40' : 'border-hairline hover:border-aqua/40'
      }`}
      style={{ background: vars.panel }}
      aria-pressed={active}
    >
      <div className="flex items-center gap-1.5">
        {[vars.accent, vars.accent2, vars.text, vars.muted].map((c, i) => (
          <span
            key={i}
            className="h-6 w-6 rounded-full border"
            style={{ background: c, borderColor: vars.border }}
          />
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs font-medium" style={{ color: vars.text }}>
          {theme.name}
        </span>
        {active && (
          <span className="flex h-5 w-5 items-center justify-center rounded-full" style={{ background: vars.accent }}>
            <Check size={12} style={{ color: vars.bg }} />
          </span>
        )}
      </div>
      <span
        className="mt-1 block font-mono text-[10px]"
        style={{ color: vars.muted }}
      >
        {themeKey}
      </span>
    </button>
  );
}

export default function Appearance() {
  const { theme, setTheme } = useTheme();
  const upsert = useUpsertSingle('SiteSettings');
  const [saved, setSaved] = useState('');

  const select = async (key) => {
    setTheme(key); // instant preview + local persistence
    setSaved('');
    try {
      await upsert.mutateAsync({ activeTheme: key });
      setSaved(key);
      setTimeout(() => setSaved(''), 2000);
    } catch {
      /* preview still applies even if the save fails */
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-heading text-2xl font-bold text-ink-text">Appearance</h2>
        {saved && <span className="text-sm text-aqua">Saved ✓</span>}
      </div>
      <p className="mb-8 max-w-2xl text-sm text-ink-muted">
        Pick a color theme. The whole site restyles instantly and the choice is saved as the
        site default for visitors.
      </p>

      <section className="mb-8">
        <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">Dark</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {DARK_THEMES.map((k) => (
            <Swatch key={k} themeKey={k} active={theme === k} onSelect={select} />
          ))}
        </div>
      </section>

      <section>
        <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">Light</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {LIGHT_THEMES.map((k) => (
            <Swatch key={k} themeKey={k} active={theme === k} onSelect={select} />
          ))}
        </div>
      </section>
    </div>
  );
}
