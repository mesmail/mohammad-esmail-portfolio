// Declarative config for every editable collection. Drives the admin sidebar,
// the generic record forms (bilingual inputs, tag chips, toggles), and list
// row titles. Field types: text | textarea | bool | tags | number | image | select.

import {
  User, BarChart3, Cpu, FlaskConical, Briefcase, FolderGit2,
  GraduationCap, Award, Mail, Settings2,
} from 'lucide-react';

export const COLLECTIONS = {
  Profile: {
    name: 'Profile',
    kind: 'single',
    label: 'Profile',
    icon: User,
    fields: [
      { key: 'fullName', type: 'text', bilingual: true, label: 'Full name' },
      { key: 'tagline', type: 'text', bilingual: true, label: 'Tagline' },
      { key: 'subline', type: 'textarea', bilingual: true, label: 'Sub-line' },
      { key: 'statusLabel', type: 'text', bilingual: true, label: 'Status label' },
      { key: 'availabilityOn', type: 'bool', label: 'Show "available" status pill' },
      { key: 'location', type: 'text', bilingual: true, label: 'Location' },
      { key: 'yearsExperience', type: 'text', label: 'Years of experience (e.g. 20+)' },
      { key: 'profileImageUrl', type: 'image', label: 'Profile image URL' },
      { key: 'cvUrl', type: 'file', label: 'CV / Resume (PDF)' },
      { key: 'aboutText', type: 'textarea', bilingual: true, label: 'About (blank line = new paragraph)', rows: 6 },
    ],
  },

  Stat: {
    name: 'Stat',
    kind: 'list',
    label: 'Hero stats',
    icon: BarChart3,
    titleKey: 'label',
    fields: [
      { key: 'value', type: 'text', label: 'Value (e.g. 20+)' },
      { key: 'label', type: 'text', bilingual: true, label: 'Label' },
    ],
  },

  ExpertiseGroup: {
    name: 'ExpertiseGroup',
    kind: 'list',
    label: 'Expertise',
    icon: Cpu,
    titleKey: 'groupTitle',
    fields: [
      { key: 'groupTitle', type: 'text', bilingual: true, label: 'Group title' },
      { key: 'skills', type: 'tags', bilingual: true, label: 'Skills' },
    ],
  },

  Research: {
    name: 'Research',
    kind: 'list',
    label: 'Research',
    icon: FlaskConical,
    titleKey: 'title',
    fields: [
      { key: 'title', type: 'text', bilingual: true, label: 'Title' },
      { key: 'description', type: 'textarea', bilingual: true, label: 'Description' },
      { key: 'tags', type: 'tags', label: 'Tags' },
    ],
  },

  Experience: {
    name: 'Experience',
    kind: 'list',
    label: 'Experience',
    icon: Briefcase,
    titleKey: 'role',
    fields: [
      { key: 'role', type: 'text', bilingual: true, label: 'Role' },
      { key: 'company', type: 'text', bilingual: true, label: 'Company' },
      { key: 'sector', type: 'text', bilingual: true, label: 'Sector' },
      { key: 'location', type: 'text', bilingual: true, label: 'Location' },
      { key: 'startDate', type: 'text', label: 'Start (e.g. Jan 2023)' },
      { key: 'endDate', type: 'text', label: 'End (e.g. Jul 2025)' },
      { key: 'current', type: 'bool', label: 'Current role' },
      { key: 'bullets', type: 'tags', bilingual: true, label: 'Bullet points', multiline: true },
    ],
  },

  Project: {
    name: 'Project',
    kind: 'list',
    label: 'Projects',
    icon: FolderGit2,
    titleKey: 'name',
    fields: [
      { key: 'name', type: 'text', bilingual: true, label: 'Name' },
      { key: 'subtitle', type: 'text', bilingual: true, label: 'Subtitle / role' },
      { key: 'period', type: 'text', label: 'Period' },
      { key: 'techTags', type: 'tags', label: 'Tech tags' },
      { key: 'description', type: 'textarea', bilingual: true, label: 'Description' },
      { key: 'status', type: 'tags', bilingual: true, label: 'Status lines (implemented vs planned)', multiline: true },
      { key: 'link', type: 'text', label: 'Link / repository (URL)' },
    ],
  },

  Education: {
    name: 'Education',
    kind: 'list',
    label: 'Education',
    icon: GraduationCap,
    titleKey: 'degree',
    fields: [
      { key: 'degree', type: 'text', bilingual: true, label: 'Degree' },
      { key: 'institution', type: 'text', bilingual: true, label: 'Institution' },
      { key: 'period', type: 'text', label: 'Period' },
      { key: 'note', type: 'textarea', bilingual: true, label: 'Note (optional)' },
    ],
  },

  Certification: {
    name: 'Certification',
    kind: 'list',
    label: 'Certifications',
    icon: Award,
    titleKey: 'title',
    fields: [
      { key: 'title', type: 'text', bilingual: true, label: 'Title' },
      { key: 'issuer', type: 'text', bilingual: true, label: 'Issuer' },
      { key: 'year', type: 'text', label: 'Year' },
    ],
  },

  Contact: {
    name: 'Contact',
    kind: 'single',
    label: 'Contact',
    icon: Mail,
    fields: [
      { key: 'heading', type: 'text', bilingual: true, label: 'Heading' },
      { key: 'message', type: 'textarea', bilingual: true, label: 'Message' },
      { key: 'whatsapp', type: 'text', label: 'WhatsApp number (e.g. 601165052660)' },
      { key: 'email', type: 'text', label: 'Email' },
      { key: 'linkedin', type: 'text', label: 'LinkedIn URL' },
      { key: 'github', type: 'text', label: 'GitHub URL' },
    ],
  },

  SiteSettings: {
    name: 'SiteSettings',
    kind: 'single',
    label: 'Site settings',
    icon: Settings2,
    fields: [
      { key: 'siteTitle', type: 'text', bilingual: true, label: 'Site / brand title' },
      { key: 'metaDescription', type: 'textarea', bilingual: true, label: 'Meta description' },
      {
        key: 'defaultLanguage', type: 'select', label: 'Default language',
        options: [{ value: 'en', label: 'English' }, { value: 'ar', label: 'العربية' }, { value: 'pt', label: 'Português' }],
      },
    ],
  },
};

// Order the collections appear in the admin sidebar.
export const ADMIN_ORDER = [
  'SiteSettings', 'Profile', 'Stat', 'ExpertiseGroup', 'Research',
  'Experience', 'Project', 'Education', 'Certification', 'Contact',
];

/** Build an empty form value object from a collection's field definitions. */
export function emptyRecord(name) {
  const cfg = COLLECTIONS[name];
  const rec = {};
  for (const f of cfg.fields) {
    if (f.type === 'tags') {
      if (f.bilingual) { rec[`${f.key}_en`] = []; rec[`${f.key}_ar`] = []; rec[`${f.key}_pt`] = []; }
      else rec[f.key] = [];
    } else if (f.type === 'bool') {
      rec[f.key] = false;
    } else if (f.bilingual) {
      rec[`${f.key}_en`] = ''; rec[`${f.key}_ar`] = ''; rec[`${f.key}_pt`] = '';
    } else {
      rec[f.key] = f.type === 'select' && f.options?.length ? f.options[0].value : '';
    }
  }
  return rec;
}

/**
 * Prepare an existing record for editing: fill missing bilingual arrays from a
 * legacy language-neutral field of the same key (e.g. old `skills` -> `skills_en`),
 * so data entered before a field became bilingual is preserved in the form.
 */
export function normalizeRecord(name, record) {
  const cfg = COLLECTIONS[name];
  const next = { ...record };
  for (const f of cfg.fields) {
    if (f.type === 'tags' && f.bilingual) {
      const legacy = record[f.key];
      if (Array.isArray(legacy) && legacy.length) {
        if (!next[`${f.key}_en`]?.length) next[`${f.key}_en`] = legacy;
        if (!next[`${f.key}_ar`]?.length) next[`${f.key}_ar`] = legacy;
        if (!next[`${f.key}_pt`]?.length) next[`${f.key}_pt`] = legacy;
      }
    }
  }
  return next;
}

/** Human label for a list row. */
export function rowTitle(name, record, lang = 'en') {
  const cfg = COLLECTIONS[name];
  if (!cfg.titleKey) return record.id;
  return (
    record[`${cfg.titleKey}_${lang}`] ||
    record[`${cfg.titleKey}_en`] ||
    record[cfg.titleKey] ||
    '(untitled)'
  );
}
