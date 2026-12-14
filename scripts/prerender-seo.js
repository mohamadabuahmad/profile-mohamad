/* Runs after `npm run build` (npm "postbuild").
 *
 * The site is a client-side React app. So that crawlers and link previews that don't run
 * JavaScript (LinkedIn, WhatsApp, Slack, Google's first pass) see the right language, this
 * writes one static HTML file per language — /, /ar, /he — with its own <html lang/dir>,
 * title, description, canonical, hreflang alternates, social tags and JSON-LD, plus a
 * 404.html that is not indexed. Vercel serves these files directly.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const build = path.join(root, 'build');

// Mirrors src/i18n/locales.js (that file is an ES module, this script is CommonJS).
const LOCALES = {
  en: { dir: 'ltr', prefix: '', ogLocale: 'en_US' },
  ar: { dir: 'rtl', prefix: '/ar', ogLocale: 'ar_AR' },
  he: { dir: 'rtl', prefix: '/he', ogLocale: 'he_IL' },
};
const ORDER = ['en', 'ar', 'he'];
const SITE_URL = 'https://www.mohamaddev.com';
const SAME_AS = ['https://www.linkedin.com/in/mohamad-abu-ahmad-817a82262/', 'https://github.com/mohamadabuahmad'];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const shell = fs.readFileSync(path.join(build, 'index.html'), 'utf8');
const manifest = require(path.join(build, 'asset-manifest.json')).files;
const content = Object.fromEntries(ORDER.map((l) => [l, require(path.join(root, `src/content/${l}.json`))]));
const cv = require(path.join(root, 'src/data/cv.js'));

const urlFor = (locale) => (LOCALES[locale].prefix ? `${SITE_URL}${LOCALES[locale].prefix}` : `${SITE_URL}/`);

const person = (locale) => {
  const facts = cv[locale];
  const job = cv.en.experience.find((e) => e.current);
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: cv.en.name,
    alternateName: locale === 'en' ? undefined : facts.name,
    jobTitle: facts.headline,
    description: content[locale].statement,
    url: `${SITE_URL}/`,
    email: `mailto:${cv.en.email}`,
    image: `${SITE_URL}/me.jpg`,
    sameAs: SAME_AS,
    worksFor: job ? { '@type': 'Organization', name: job.org } : undefined,
    alumniOf: { '@type': 'CollegeOrUniversity', name: cv.en.education[0].org },
    address: { '@type': 'PostalAddress', addressRegion: facts.location.split(',')[0], addressCountry: 'IL' },
    knowsLanguage: ['ar', 'he', 'en'],
    knowsAbout: cv.en.skills.flatMap((g) => g.items).slice(0, 16),
  };
};

const graphFor = (locale) => {
  const meta = content[locale].meta.home;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person(locale),
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: cv.en.name,
        inLanguage: ORDER,
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${urlFor(locale)}#page`,
        url: urlFor(locale),
        name: meta.title,
        description: meta.description,
        inLanguage: locale,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#person` },
        dateModified: new Date().toISOString().slice(0, 10),
      },
    ],
  };
};

// Preload the faces each page paints first, so the text doesn't re-render late when a
// font swaps in: Inter (Latin) everywhere, plus the Arabic or Hebrew face on those pages.
const FONT_FILES = {
  en: [/inter-latin-wght-normal.*\.woff2$/],
  ar: [/inter-latin-wght-normal.*\.woff2$/, /ibm-plex-sans-arabic-arabic-400-normal.*\.woff2$/],
  he: [/inter-latin-wght-normal.*\.woff2$/, /heebo-hebrew-wght-normal.*\.woff2$/],
};
const fontPreloadsFor = (locale) =>
  FONT_FILES[locale].flatMap((re) =>
    Object.entries(manifest)
      .filter(([key]) => re.test(key))
      .map(([, href]) => `<link rel="preload" as="font" type="font/woff2" href="${href}" crossorigin/>`)
  );

const render = (locale, { notFound = false } = {}) => {
  const t = content[locale];
  const meta = notFound ? t.meta.notfound : t.meta.home;
  const { dir } = LOCALES[locale];
  const url = urlFor(locale);
  const image = `${SITE_URL}${t.meta.home.image}`;
  let html = shell;

  const replace = (pattern, value, label) => {
    if (!pattern.test(html)) throw new Error(`prerender-seo: could not find ${label} in build/index.html`);
    html = html.replace(pattern, (_, start, end) => `${start}${esc(value)}${end}`);
  };

  if (!/<html lang="en">/.test(html)) throw new Error('prerender-seo: could not find <html lang="en">');
  html = html.replace('<html lang="en">', `<html lang="${locale}" dir="${dir}">`);
  replace(/(<title>)[^<]*(<\/title>)/, meta.title, '<title>');
  replace(/(<meta name="description" content=")[^"]*(")/, meta.description, 'meta description');
  replace(/(<meta property="og:title" content=")[^"]*(")/, meta.title, 'og:title');
  replace(/(<meta property="og:description" content=")[^"]*(")/, meta.description, 'og:description');
  replace(/(<meta property="og:url" content=")[^"]*(")/, url, 'og:url');
  replace(/(<meta property="og:image" content=")[^"]*(")/, image, 'og:image');
  replace(/(<meta name="twitter:title" content=")[^"]*(")/, meta.title, 'twitter:title');
  replace(/(<meta name="twitter:description" content=")[^"]*(")/, meta.description, 'twitter:description');
  replace(/(<meta name="twitter:image" content=")[^"]*(")/, image, 'twitter:image');

  const fontPreloads = fontPreloadsFor(locale);
  if (fontPreloads.length < FONT_FILES[locale].length) console.warn(`prerender-seo: font preload missing for ${locale}`);
  const head = notFound
    ? [...fontPreloads, '<meta name="robots" content="noindex, follow"/>']
    : [
        ...fontPreloads,
        `<link rel="canonical" href="${esc(url)}"/>`,
        ...ORDER.map((l) => `<link rel="alternate" hreflang="${l}" href="${urlFor(l)}"/>`),
        `<link rel="alternate" hreflang="x-default" href="${urlFor('en')}"/>`,
        `<meta property="og:locale" content="${LOCALES[locale].ogLocale}"/>`,
        ...ORDER.filter((l) => l !== locale).map((l) => `<meta property="og:locale:alternate" content="${LOCALES[l].ogLocale}"/>`),
        '<meta property="og:image:width" content="1200"/>',
        '<meta property="og:image:height" content="630"/>',
        `<meta property="og:image:alt" content="${esc(t.meta.home.imageAlt)}"/>`,
        `<script type="application/ld+json">${JSON.stringify(graphFor(locale)).replace(/</g, '\\u003c')}</script>`,
      ];
  html = html.replace('</head>', `${head.join('')}</head>`);

  if (notFound) {
    fs.writeFileSync(path.join(build, '404.html'), html);
    return '404.html';
  }
  const outDir = path.join(build, LOCALES[locale].prefix);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  return LOCALES[locale].prefix || '/';
};

const written = ORDER.map((locale) => render(locale));
written.push(render('en', { notFound: true }));
console.log(`prerender-seo: wrote ${written.join(', ')}`);
