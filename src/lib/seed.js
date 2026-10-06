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
    activeTheme: 'academicPaper',
  },

  Profile: {
    fullName_en: 'Mohammad Esmail',
    fullName_ar: 'محمد إسماعيل',
    tagline_en: 'Senior Software & AI Engineer — Embedded Systems, IoT & Edge Intelligence',
    tagline_ar: 'مهندس برمجيات وذكاء اصطناعي أول — أنظمة مدمجة، إنترنت الأشياء، وذكاء الحافة',
    subline_en:
      '20+ years across embedded, IoT and full-stack systems — now researching on-device AI: Federated Learning, TinyML and privacy-preserving intelligence for constrained devices.',
    subline_ar:
      'أكثر من ٢٠ عاماً في الأنظمة المدمجة وإنترنت الأشياء وتطوير الويب — والآن أبحث في الذكاء على الجهاز: التعلّم الفيدرالي و TinyML وذكاء يصون الخصوصية للأجهزة المحدودة الموارد.',
    statusLabel_en: ui.en.hero.available,
    statusLabel_ar: ui.ar.hero.available,
    availabilityOn: true,
    location_en: 'Seri Kembangan, Selangor, Malaysia',
    location_ar: 'سري كمبانجان، سلاغور، ماليزيا',
    yearsExperience: '20+',
    profileImageUrl: '',
    aboutText_en:
      "Senior Embedded Software Engineer with 20+ years across embedded systems, IoT and Edge AI — from low-level firmware on STM32/ESP32 to enterprise and cloud platforms. I've led cross-functional teams and shipped measurable results in renewable energy, fintech, insurance and ERP.\n\nMy focus now is research in Federated Learning, TinyML and privacy-preserving AI — intelligence that runs on the edge while keeping data private, advancing intelligent edge computing toward doctoral research.",
    aboutText_ar:
      'مهندس برمجيات مدمجة أول بخبرة تتجاوز ٢٠ عاماً في الأنظمة المدمجة وإنترنت الأشياء وذكاء الحافة — من البرمجيات الثابتة على STM32/ESP32 إلى الأنظمة المؤسسية والسحابة. قدت فرقاً متعددة التخصّصات وحقّقت نتائج ملموسة في الطاقة المتجددة والتقنية المالية والتأمين وأنظمة تخطيط الموارد.\n\nتركيزي الآن البحث في التعلّم الفيدرالي و TinyML وذكاء يصون الخصوصية — ذكاء يعمل على الحافة مع حماية البيانات، دفعاً لحوسبة الحافة الذكية نحو البحث الدكتوراه.',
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

  Stat: [
    { value: '20+', label_en: 'Years experience', label_ar: 'سنوات خبرة', order: 0 },
    { value: '6', label_en: 'Senior / lead roles', label_ar: 'أدوار قيادية', order: 1 },
    { value: '5', label_en: 'Industry domains', label_ar: 'قطاعات صناعية', order: 2 },
  ],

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