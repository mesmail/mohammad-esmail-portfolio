// Optional seed content — the portfolio owner's real data, mapped to entity
// shape. Collections start EMPTY; the admin "Import my content" button writes
// these records so nothing from the original site is lost.

import {
  ui, expertise, researchInterests, experience, earlierExperience,
  projects, education, certifications, contactChannels,
} from './translations';

const splitPeriod = (period = '') => {
  const [start = '', end = ''] = period.split(/\s*[–-]\s*/);
  return { startDate: start.trim(), endDate: end.trim() };
};

const channel = (type) => contactChannels.find((c) => c.type === type)?.href || '';

export const SEED = {
  SiteSettings: {
    siteTitle_en: 'Mohammad Esmail',
    siteTitle_ar: 'محمد إسماعيل',
    metaDescription_en: ui.en.hero.subline,
    metaDescription_ar: ui.ar.hero.subline,
    defaultLanguage: 'en',
    activeTheme: 'academic',
  },

  Profile: {
    fullName_en: 'Mohammad Esmail',
    fullName_ar: 'محمد إسماعيل',
    tagline_en: ui.en.hero.tagline,
    tagline_ar: ui.ar.hero.tagline,
    subline_en: ui.en.hero.subline,
    subline_ar: ui.ar.hero.subline,
    statusLabel_en: ui.en.hero.available,
    statusLabel_ar: ui.ar.hero.available,
    availabilityOn: true,
    location_en: 'Selangor, Malaysia',
    location_ar: 'سلاغور، ماليزيا',
    yearsExperience: '20+',
    profileImageUrl: '',
    aboutText_en: `${ui.en.about.p1}\n\n${ui.en.about.p2}`,
    aboutText_ar: `${ui.ar.about.p1}\n\n${ui.ar.about.p2}`,
  },

  Contact: {
    heading_en: ui.en.contact.title,
    heading_ar: ui.ar.contact.title,
    message_en: ui.en.contact.subtitle,
    message_ar: ui.ar.contact.subtitle,
    whatsapp: '601165052660',
    email: 'moh.esmail@gmail.com',
    linkedin: channel('linkedin'),
    github: channel('github'),
  },

  Stat: ui.en.hero.stats.map((s, i) => ({
    value: s.value,
    label_en: s.label,
    label_ar: ui.ar.hero.stats[i]?.label || s.label,
    order: i,
  })),

  ExpertiseGroup: expertise.map((g, i) => ({
    groupTitle_en: g.title_en,
    groupTitle_ar: g.title_ar,
    skills_en: g.skills,
    skills_ar: g.skills,
    order: i,
  })),

  Research: [
    {
      title_en: ui.en.research.proposalTitle,
      title_ar: ui.ar.research.proposalTitle,
      description_en: ui.en.research.proposalDesc,
      description_ar: ui.ar.research.proposalDesc,
      tags: researchInterests.en,
      order: 0,
    },
  ],

  Experience: [
    ...experience.map((r, i) => {
      const { startDate, endDate } = splitPeriod(r.period);
      return {
        role_en: r.role_en,
        role_ar: r.role_ar,
        company_en: r.company,
        company_ar: r.company,
        sector_en: '',
        sector_ar: '',
        location_en: r.location,
        location_ar: r.location,
        startDate,
        endDate,
        current: /present|current/i.test(r.period),
        bullets_en: r.points_en,
        bullets_ar: r.points_ar,
        order: i,
      };
    }),
    ...earlierExperience.map((r, i) => {
      const { startDate, endDate } = splitPeriod(r.period);
      return {
        role_en: r.role_en,
        role_ar: r.role_ar,
        company_en: r.company,
        company_ar: r.company,
        sector_en: '',
        sector_ar: '',
        location_en: r.location,
        location_ar: r.location,
        startDate,
        endDate,
        current: false,
        bullets_en: [],
        bullets_ar: [],
        order: experience.length + i,
      };
    }),
  ],

  Project: projects.map((p, i) => ({
    name_en: p.title,
    name_ar: p.title,
    subtitle_en: p.role_en,
    subtitle_ar: p.role_ar,
    period: p.period,
    techTags: p.tech,
    description_en: p.desc_en,
    description_ar: p.desc_ar,
    link: '',
    order: i,
  })),

  Education: education.map((e, i) => ({
    degree_en: e.degree_en,
    degree_ar: e.degree_ar,
    institution_en: e.institution,
    institution_ar: e.institution,
    period: e.period,
    note_en: e.detail_en,
    note_ar: e.detail_ar,
    order: i,
  })),

  Certification: certifications.map((c, i) => ({
    title_en: c.title,
    title_ar: c.title,
    issuer_en: c.issuer,
    issuer_ar: c.issuer,
    year: c.year,
    order: i,
  })),
};
