import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { useSingle, useCollection, loc } from '@/lib/entities';
import { useTenant } from '@/lib/TenantContext';
import { ROOT_DOMAIN } from '@/lib/backend/config';

export default function Footer() {
  const { t, lang } = useLanguage();
  const tenant = useTenant();
  const { data: settings } = useSingle('SiteSettings');
  const { data: profile } = useSingle('Profile');
  const { data: contact } = useSingle('Contact');
  const { data: expertise = [] } = useCollection('ExpertiseGroup');
  const { data: research = [] } = useCollection('Research');
  const { data: experience = [] } = useCollection('Experience');
  const { data: projects = [] } = useCollection('Project');

  const brand =
    loc(settings, 'siteTitle', lang) || loc(profile, 'fullName', lang) || 'Portfolio';
  const year = new Date().getFullYear();

  const hasContact = !!(contact?.whatsapp || contact?.email || contact?.linkedin || contact?.github);

  const links = [
    loc(profile, 'aboutText', lang) && { id: 'about', key: 'about' },
    expertise.length && { id: 'expertise', key: 'expertise' },
    research.length && { id: 'research', key: 'research' },
    experience.length && { id: 'experience', key: 'experience' },
    projects.length && { id: 'projects', key: 'projects' },
    hasContact && { id: 'contact', key: 'contact' },
  ].filter(Boolean);

  return (
    <footer className="border-t border-hairline bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row lg:px-8">
        <div className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-aqua" />
          <span className="font-heading text-sm font-semibold text-ink-text">{brand}</span>
        </div>

        {links.length > 0 && (
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className="text-sm text-ink-muted transition-colors hover:text-aqua"
              >
                {t.nav[l.key]}
              </a>
            ))}
          </nav>
        )}

        <p className="font-mono text-xs text-ink-muted/80">
          © {year} {brand}. {t.footer.rightsSuffix}
        </p>
      </div>

      {/* Free-plan branding badge (multi-tenant SaaS only) */}
      {tenant.isMultitenant && tenant.site && tenant.site.plan !== 'pro' && (
        <div className="border-t border-hairline/60 py-3 text-center">
          <a
            href={ROOT_DOMAIN ? `https://${ROOT_DOMAIN}` : '/'}
            className="font-mono text-[11px] text-ink-muted/70 transition-colors hover:text-aqua"
          >
            {lang === 'ar' ? 'صُمِّم عبر' : 'Made with'} {ROOT_DOMAIN || 'Portfolios'}
          </a>
        </div>
      )}
    </footer>
  );
}
