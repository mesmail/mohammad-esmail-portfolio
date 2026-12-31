// Color themes for the portfolio. Each theme sets seven CSS variables that the
// whole UI reads from, so switching a theme instantly restyles the site with no
// rebuild. Variables: --bg, --panel, --border, --text, --muted, --accent, --accent2.

export const THEMES = {
  // ---- Dark themes ----
  academic: {
    key: 'academic',
    name: 'Academic Navy',
    group: 'dark',
    vars: { bg: '#0B1120', panel: '#131C31', border: '#26324A', text: '#ECF1F8', muted: '#8A97AD', accent: '#C9A24E', accent2: '#3E6BE0' },
  },
  aqua: {
    key: 'aqua',
    name: 'Aqua Edge',
    group: 'dark',
    vars: { bg: '#0A0E16', panel: '#111826', border: '#1F2A3C', text: '#E8EDF4', muted: '#7E8CA0', accent: '#5EEAD4', accent2: '#4C7DF0' },
  },
  violet: {
    key: 'violet',
    name: 'Cyber Violet',
    group: 'dark',
    vars: { bg: '#0B0A14', panel: '#16121F', border: '#2A2140', text: '#ECE8F4', muted: '#8C84A0', accent: '#A78BFA', accent2: '#6366F1' },
  },
  emerald: {
    key: 'emerald',
    name: 'Emerald Slate',
    group: 'dark',
    vars: { bg: '#0B0F0E', panel: '#121A18', border: '#1F2E2A', text: '#E8F4F0', muted: '#7E9A90', accent: '#34D399', accent2: '#10B981' },
  },
  amber: {
    key: 'amber',
    name: 'Sunset Amber',
    group: 'dark',
    vars: { bg: '#100C0A', panel: '#1A1512', border: '#2E2620', text: '#F4EEE8', muted: '#A0917E', accent: '#F59E0B', accent2: '#FB923C' },
  },
  royal: {
    key: 'royal',
    name: 'Royal Blue',
    group: 'dark',
    vars: { bg: '#0A0F1E', panel: '#121A2E', border: '#1F2C44', text: '#E8EDF4', muted: '#7E8CA0', accent: '#3B82F6', accent2: '#60A5FA' },
  },
  rose: {
    key: 'rose',
    name: 'Crimson Noir',
    group: 'dark',
    vars: { bg: '#120A0D', panel: '#1E1116', border: '#3A1F2A', text: '#F4E8EE', muted: '#A0808C', accent: '#FB7185', accent2: '#F43F5E' },
  },
  cyan: {
    key: 'cyan',
    name: 'Deep Ocean',
    group: 'dark',
    vars: { bg: '#06121A', panel: '#0E1E2A', border: '#1A3444', text: '#E8F2F8', muted: '#7E96A6', accent: '#22D3EE', accent2: '#0EA5E9' },
  },
  // ---- Light themes ----
  academicPaper: {
    key: 'academicPaper',
    name: 'Academic Blue',
    group: 'light',
    // Lattes-inspired academic identity: institutional blue primary, with a
    // warm gold as the secondary accent. onAccent keeps button text white so
    // it stays legible on the darker blue.
    vars: { bg: '#F5F8FC', panel: '#FFFFFF', border: '#DEE7F2', text: '#13233B', muted: '#566477', accent: '#1C5D9E', accent2: '#B8862F', onAccent: '#FFFFFF' },
  },
  paper: {
    key: 'paper',
    name: 'Clean Paper',
    group: 'light',
    vars: { bg: '#F8FAFC', panel: '#FFFFFF', border: '#E2E8F0', text: '#0F172A', muted: '#64748B', accent: '#0D9488', accent2: '#2563EB' },
  },
  ivory: {
    key: 'ivory',
    name: 'Warm Ivory',
    group: 'light',
    vars: { bg: '#FAF7F2', panel: '#FFFFFF', border: '#EAE3D8', text: '#1C1917', muted: '#78716C', accent: '#EA580C', accent2: '#D97706' },
  },
  mist: {
    key: 'mist',
    name: 'Cool Mist',
    group: 'light',
    vars: { bg: '#F5F7FA', panel: '#FFFFFF', border: '#E4E9F0', text: '#111827', muted: '#6B7280', accent: '#4F46E5', accent2: '#7C3AED' },
  },
};

export const DEFAULT_THEME = 'academicPaper';
export const THEME_KEYS = Object.keys(THEMES);
export const DARK_THEMES = THEME_KEYS.filter((k) => THEMES[k].group === 'dark');
export const LIGHT_THEMES = THEME_KEYS.filter((k) => THEMES[k].group === 'light');

/**
 * Convert a #RRGGBB hex to a space-separated "r g b" channel string.
 * Space-separated so it can be used as `rgb(var(--x-rgb) / <alpha>)`, which is
 * what lets Tailwind opacity modifiers (e.g. bg-aqua/40) work with theme vars.
 */
export function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

/** Apply a theme's variables to a root element (defaults to :root). */
export function applyTheme(themeKey, root) {
  const theme = THEMES[themeKey] || THEMES[DEFAULT_THEME];
  const el = root || document.documentElement;
  const { vars } = theme;
  // Hex values (spec variables, handy for direct CSS use).
  el.style.setProperty('--bg', vars.bg);
  el.style.setProperty('--panel', vars.panel);
  el.style.setProperty('--border', vars.border);
  el.style.setProperty('--text', vars.text);
  el.style.setProperty('--muted', vars.muted);
  el.style.setProperty('--accent', vars.accent);
  el.style.setProperty('--accent2', vars.accent2);
  // Channel triplets — consumed by Tailwind colors as rgb(var(--x-rgb)/alpha).
  el.style.setProperty('--bg-rgb', hexToRgb(vars.bg));
  el.style.setProperty('--panel-rgb', hexToRgb(vars.panel));
  el.style.setProperty('--border-rgb', hexToRgb(vars.border));
  el.style.setProperty('--text-rgb', hexToRgb(vars.text));
  el.style.setProperty('--muted-rgb', hexToRgb(vars.muted));
  el.style.setProperty('--accent-rgb', hexToRgb(vars.accent));
  el.style.setProperty('--accent2-rgb', hexToRgb(vars.accent2));
  // Readable text color to place ON an accent-colored surface (buttons, pills).
  // Dark themes have bright accents → use the (dark) bg; light themes use a
  // fixed dark ink so text stays legible on gold/teal/etc. accents.
  el.style.setProperty(
    '--on-accent-rgb',
    vars.onAccent ? hexToRgb(vars.onAccent) : theme.group === 'light' ? '17 26 43' : hexToRgb(vars.bg),
  );
  el.dataset.theme = theme.key;
  el.dataset.themeGroup = theme.group;
  return theme;
}
