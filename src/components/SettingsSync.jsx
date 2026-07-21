import { useEffect } from 'react';
import { useSingle, loc } from '@/lib/entities';
import { useTheme } from '@/lib/ThemeContext';
import { useLanguage } from '@/lib/LanguageContext';

/**
 * Applies SiteSettings to the running app: default theme, default language,
 * and document <title> / meta description. Renders nothing.
 */
export default function SettingsSync() {
  const { data: settings } = useSingle('SiteSettings');
  const { syncFromSettings } = useTheme();
  const { syncDefault, lang } = useLanguage();

  useEffect(() => {
    if (settings?.activeTheme) syncFromSettings(settings.activeTheme);
  }, [settings?.activeTheme, syncFromSettings]);

  useEffect(() => {
    if (settings?.defaultLanguage) syncDefault(settings.defaultLanguage);
  }, [settings?.defaultLanguage, syncDefault]);

  useEffect(() => {
    const title = loc(settings, 'siteTitle', lang);
    if (title) document.title = title;
    const desc = loc(settings, 'metaDescription', lang);
    if (desc) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', desc);
    }
  }, [settings, lang]);

  return null;
}
