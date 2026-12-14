import React, { useEffect, useMemo } from 'react';
import useSeo from '../hooks/useSeo';
import { LOCALES, LOCALE_ORDER, SITE, homePath } from '../i18n/locales';
import { SiteProvider } from '../app/SiteContext';
import CONTENT from '../content';

// Sets the document language and direction while a page is mounted.
const useDocumentLocale = (locale) => {
  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = LOCALES[locale].dir;
  }, [locale]);
};

// Every page renders inside this: locale, metadata and the skip link.
// `pathFor` gives this page's path in any language (the portfolio by default).
const PageShell = ({ locale = 'en', meta = 'home', pathFor = homePath, children }) => {
  const t = CONTENT[locale];
  const value = useMemo(() => ({ locale, t, pathFor }), [locale, t, pathFor]);
  const m = t.meta[meta];
  const indexable = meta !== 'notfound';

  useDocumentLocale(locale);
  useSeo({
    title: m.title,
    description: m.description,
    url: `${SITE.url}${indexable ? pathFor(locale) : ''}`,
    image: `${SITE.url}${(m.image ? m : t.meta.home).image}`,
    locale: LOCALES[locale].ogLocale,
    robots: indexable ? undefined : 'noindex, follow',
    alternates: indexable
      ? LOCALE_ORDER.map((code) => ({ hrefLang: code, href: `${SITE.url}${pathFor(code)}` }))
      : [],
  });

  return (
    <SiteProvider value={value}>
      <a className="skip" href="#main">
        {t.nav.skip}
      </a>
      {children}
    </SiteProvider>
  );
};

export default PageShell;
