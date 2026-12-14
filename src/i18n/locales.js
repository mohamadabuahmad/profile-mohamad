// The three languages the site is published in. Each language has the portfolio
// (/, /ar, /he; sections are anchors on that page) and a services landing page
// (/services, /ar/services, /he/services) that the portfolio does not link to.

export const LOCALES = {
  en: { dir: 'ltr', name: 'English', short: 'EN', prefix: '', ogLocale: 'en_US' },
  ar: { dir: 'rtl', name: 'العربية', short: 'ع', prefix: '/ar', ogLocale: 'ar_AR' },
  he: { dir: 'rtl', name: 'עברית', short: 'ע', prefix: '/he', ogLocale: 'he_IL' },
};

export const LOCALE_ORDER = ['en', 'ar', 'he'];
export const DEFAULT_LOCALE = 'en';

// In page order. Each is the id of a <section> on the home page.
export const SECTIONS = ['about', 'experience', 'projects', 'skills', 'contact'];

// Pages of the previous multi-page site and the section that replaced each.
// vercel.json has the same map as permanent redirects.
export const LEGACY = { about: 'about', work: 'projects', contact: 'contact' };

export const homePath = (locale = DEFAULT_LOCALE) => (LOCALES[locale] || LOCALES.en).prefix || '/';

export const servicesPath = (locale = DEFAULT_LOCALE) => `${(LOCALES[locale] || LOCALES.en).prefix}/services`;

export const SITE = {
  url: 'https://www.mohamaddev.com',
  email: 'mohamdadm25@gmail.com',
  social: {
    linkedin: 'https://www.linkedin.com/in/mohamad-abu-ahmad-817a82262/',
    github: 'https://github.com/mohamadabuahmad',
  },
};
