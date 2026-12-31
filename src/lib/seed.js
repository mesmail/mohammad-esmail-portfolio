// Optional seed content — the portfolio owner's real data, mapped to entity
// shape. Collections start EMPTY; the admin "Import my content" button writes
// these records so nothing from the original site is lost.
//
// Content is academic-positioning accurate: "Prospective Master's Researcher"
// (not enrolled, no Master's held). Trilingual: _en / _ar / _pt.

import {
  ui, expertise, researchInterests, experience, earlierExperience,
  projects, education, certifications, contactChannels,
} from './translations';

const splitPeriod = (period = '') => {
  const [start = '', end = ''] = period.split(/\s*[–-]\s*/);
  return { startDate: start.trim(), endDate: end.trim() };
};

const channel = (type) => contactChannels.find((c) => c.type === type)?.href || '';
const aboutText = (l) => `${ui[l].about.p1}\n\n${ui[l].about.p2}`;

export const SEED = {
  SiteSettings: {
    siteTitle_en: 'Mohammad Esmail',
    siteTitle_ar: 'محمد إسماعيل',
    siteTitle_pt: 'Mohammad Esmail',
    metaDescription_en: ui.en.hero.subline,
    metaDescription_ar: ui.ar.hero.subline,
    metaDescription_pt: ui.pt.hero.subline,
    defaultLanguage: 'en',
    activeTheme: 'academicPaper',
  },

  Profile: {
    fullName_en: 'Mohammad Esmail',
    fullName_ar: 'محمد إسماعيل',
    fullName_pt: 'Mohammad Esmail',
    tagline_en: ui.en.hero.tagline,
    tagline_ar: ui.ar.hero.tagline,
    tagline_pt: ui.pt.hero.tagline,
    subline_en: ui.en.hero.subline,
    subline_ar: ui.ar.hero.subline,
    subline_pt: ui.pt.hero.subline,
    statusLabel_en: ui.en.hero.available,
    statusLabel_ar: ui.ar.hero.available,
    statusLabel_pt: ui.pt.hero.available,
    availabilityOn: true,
    location_en: 'Seri Kembangan, Selangor, Malaysia',
    location_ar: 'سري كمبانجان، سلاغور، ماليزيا',
    location_pt: 'Seri Kembangan, Selangor, Malásia',
    yearsExperience: '20+',
    profileImageUrl: '/profile.jpg',
    cvUrl: '/Mohammad-Esmail-CV.pdf',
    aboutText_en: aboutText('en'),
    aboutText_ar: aboutText('ar'),
    aboutText_pt: aboutText('pt'),
  },

  Contact: {
    heading_en: ui.en.contact.title,
    heading_ar: ui.ar.contact.title,
    heading_pt: ui.pt.contact.title,
    message_en: ui.en.contact.subtitle,
    message_ar: ui.ar.contact.subtitle,
    message_pt: ui.pt.contact.subtitle,
    whatsapp: '601165052660',
    email: 'moh.esmail@gmail.com',
    linkedin: channel('linkedin'),
    github: channel('github'),
  },

  Stat: [
    { value: '20+', label_en: 'Years in engineering', label_ar: 'عاماً في الهندسة', label_pt: 'Anos em engenharia', order: 0 },
    { value: '10+', label_en: 'In embedded systems', label_ar: 'في الأنظمة المدمجة', label_pt: 'Em sistemas embarcados', order: 1 },
    { value: '3', label_en: 'Research projects', label_ar: 'مشاريع بحثية', label_pt: 'Projetos de pesquisa', order: 2 },
    { value: '5', label_en: 'Proposed research questions', label_ar: 'أسئلة بحثية مقترحة', label_pt: 'Questões de pesquisa propostas', order: 3 },
  ],

  ExpertiseGroup: expertise.map((g, i) => ({
    groupTitle_en: g.title_en,
    groupTitle_ar: g.title_ar,
    groupTitle_pt: g.title_pt,
    skills_en: g.skills,
    skills_ar: g.skills,
    skills_pt: g.skills,
    order: i,
  })),

  Research: [
    {
      title_en: ui.en.research.proposalTitle,
      title_ar: ui.ar.research.proposalTitle,
      title_pt: ui.pt.research.proposalTitle,
      description_en: ui.en.research.proposalDesc,
      description_ar: ui.ar.research.proposalDesc,
      description_pt: ui.pt.research.proposalDesc,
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
        role_pt: r.role_pt,
        company_en: r.company,
        company_ar: r.company,
        company_pt: r.company,
        sector_en: '',
        sector_ar: '',
        sector_pt: '',
        location_en: r.location,
        location_ar: r.location,
        location_pt: r.location,
        startDate,
        endDate,
        current: /present|current/i.test(r.period),
        bullets_en: r.points_en,
        bullets_ar: r.points_ar,
        bullets_pt: r.points_pt,
        order: i,
      };
    }),
    ...earlierExperience.map((r, i) => {
      const { startDate, endDate } = splitPeriod(r.period);
      return {
        role_en: r.role_en,
        role_ar: r.role_ar,
        role_pt: r.role_pt,
        company_en: r.company,
        company_ar: r.company,
        company_pt: r.company,
        sector_en: '',
        sector_ar: '',
        sector_pt: '',
        location_en: r.location,
        location_ar: r.location,
        location_pt: r.location,
        startDate,
        endDate,
        current: false,
        bullets_en: [],
        bullets_ar: [],
        bullets_pt: [],
        order: experience.length + i,
      };
    }),
  ],

  Project: projects.map((p, i) => ({
    name_en: p.title,
    name_ar: p.title,
    name_pt: p.title,
    subtitle_en: p.role_en,
    subtitle_ar: p.role_ar,
    subtitle_pt: p.role_pt,
    period: p.period,
    techTags: p.tech,
    description_en: p.desc_en,
    description_ar: p.desc_ar,
    description_pt: p.desc_pt,
    status_en: p.status_en,
    status_ar: p.status_ar,
    status_pt: p.status_pt,
    link: p.link || '',
    order: i,
  })),

  Education: education.map((e, i) => ({
    degree_en: e.degree_en,
    degree_ar: e.degree_ar,
    degree_pt: e.degree_pt,
    institution_en: e.institution,
    institution_ar: e.institution,
    institution_pt: e.institution,
    period: e.period,
    note_en: e.detail_en,
    note_ar: e.detail_ar,
    note_pt: e.detail_pt,
    order: i,
  })),

  Certification: certifications.map((c, i) => ({
    title_en: c.title,
    title_ar: c.title,
    title_pt: c.title,
    issuer_en: c.issuer,
    issuer_ar: c.issuer,
    issuer_pt: c.issuer,
    year: c.year,
    order: i,
  })),
};
