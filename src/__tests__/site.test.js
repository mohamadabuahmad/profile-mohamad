import React from 'react';
import fs from 'fs';
import { render, screen, within, fireEvent, waitFor } from '@testing-library/react';
import App from '../App';
import CONTENT from '../content';
import cvData from '../data/cv';

jest.mock('emailjs-com', () => ({ __esModule: true, default: { send: jest.fn() } }));

const { en, ar, he } = CONTENT;

const visit = async (path, locale = 'en') => {
  window.history.pushState({}, '', path);
  render(<App />);
  const heading = await screen.findByRole('heading', { level: 1 });
  await waitFor(() => expect(document.documentElement.lang).toBe(locale));
  await waitFor(() => expect(document.title).not.toBe(''));
  return heading;
};

afterEach(() => {
  window.history.pushState({}, '', '/');
  document.documentElement.lang = 'en';
  document.documentElement.dir = 'ltr';
  delete document.documentElement.dataset.theme;
  window.localStorage.clear();
  document.title = '';
});

// Same keys, same array lengths; ids, hrefs and srcs identical across languages.
const shape = (a, b, path, out) => {
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) out.push(`${path}: length`);
    else a.forEach((x, i) => shape(x, b[i], `${path}[${i}]`, out));
  } else if (a && typeof a === 'object') {
    Object.keys(a).forEach((k) => (b && k in b ? shape(a[k], b[k], `${path}.${k}`, out) : out.push(`${path}.${k}: missing`)));
  } else if ((['id', 'href', 'src', 'url', 'pdf'].includes(path.split('.').pop()) || typeof a === 'boolean') && a !== b) {
    out.push(`${path}: ${a} != ${b}`);
  }
  return out;
};

describe('content files', () => {
  test.each(['ar', 'he'])('UI copy for %s matches the English structure', (locale) => {
    expect(shape(en, CONTENT[locale], locale, [])).toEqual([]);
  });

  test.each(['ar', 'he'])('CV data for %s matches the English structure', (locale) => {
    expect(shape(cvData.en, cvData[locale], locale, [])).toEqual([]);
  });

  test('highlighted bullets point at real CV bullets', () => {
    ['en', 'ar', 'he'].forEach((l) =>
      cvData[l].experience.forEach((job) => (job.highlights || []).forEach((i) => expect(job.bullets[i]).toBeTruthy()))
    );
  });

  test('every project screenshot exists on disk in every size and format', () => {
    cvData.en.projects.flatMap((p) => p.shots).forEach((shot) => {
      ['800', '1600'].forEach((w) =>
        ['avif', 'webp'].forEach((ext) => expect(fs.existsSync(`public${shot.src}-${w}.${ext}`)).toBe(true))
      );
    });
  });

  test('the CV PDF, portrait and social images exist', () => {
    [
      cvData.en.pdf,
      '/me-96.webp',
      '/me-192.avif',
      '/me.jpg',
      ...[en, ar, he].flatMap((t) => [t.meta.home.image, t.meta.services.image]),
    ].forEach((p) =>
      expect(fs.existsSync(`public${p}`)).toBe(true)
    );
  });
});

describe('the page', () => {
  test('leads with the name, role and value statement', async () => {
    const heading = await visit('/');
    expect(heading).toHaveTextContent(cvData.en.name);
    expect(screen.getByText(en.statement)).toBeInTheDocument();
    expect(document.documentElement.dir).toBe('ltr');
    expect(document.title).toBe(en.meta.home.title);
  });

  test.each([
    ['/ar', 'ar'],
    ['/he', 'he'],
  ])('%s is localized and right-to-left', async (path, locale) => {
    const heading = await visit(path, locale);
    expect(heading).toHaveTextContent(cvData[locale].name);
    expect(document.documentElement.dir).toBe('rtl');
    expect(document.title).toBe(CONTENT[locale].meta.home.title);
  });

  test('has a canonical URL and three language alternates', async () => {
    await visit('/he', 'he');
    // eslint-disable-next-line testing-library/no-node-access
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.mohamaddev.com/he');
    // eslint-disable-next-line testing-library/no-node-access
    expect(document.head.querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(3);
  });

  test('has one landmark per region and a section nav', async () => {
    await visit('/');
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    const nav = screen.getByRole('navigation', { name: en.nav.sections });
    Object.values(en.nav.links).forEach((label) => expect(within(nav).getByRole('link', { name: label })).toBeInTheDocument());
    ['about', 'experience', 'projects', 'skills', 'contact'].forEach((id) =>
      expect(screen.getByRole('region', { name: en.nav.links[id] })).toHaveAttribute('id', id)
    );
  });

  test('shows email, LinkedIn, GitHub and the CV, and no phone number', async () => {
    await visit('/');
    const header = screen.getByRole('banner');
    expect(within(header).getByRole('link', { name: cvData.en.email })).toHaveAttribute('href', `mailto:${cvData.en.email}`);
    expect(within(header).getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', expect.stringContaining('linkedin.com'));
    expect(within(header).getByRole('link', { name: /github/i })).toHaveAttribute('href', expect.stringContaining('github.com'));
    expect(within(header).getByRole('link', { name: /download cv/i })).toHaveAttribute('href', cvData.en.pdf);
    expect(document.body.textContent).not.toMatch(/\+972|054[-\s]?\d|tel:/);
    // eslint-disable-next-line testing-library/no-node-access
    expect(document.querySelector('a[href^="tel:"]')).toBeNull();
  });

  test('experience shows the highlighted bullets of the current role', async () => {
    await visit('/');
    const job = cvData.en.experience[0];
    job.highlights.forEach((i) => expect(screen.getByText(job.bullets[i])).toBeInTheDocument());
    const hidden = job.bullets.filter((_, i) => !job.highlights.includes(i));
    hidden.forEach((b) => expect(screen.queryByText(b)).not.toBeInTheDocument());
  });

  test('LoyalX is the featured case study, with its screenshot', async () => {
    await visit('/');
    const loyalx = cvData.en.projects[0];
    const article = screen.getByRole('article', { name: loyalx.name });
    expect(within(article).getByRole('img', { name: loyalx.shots[0].alt })).toBeInTheDocument();
    expect(within(article).getByText(loyalx.problem)).toBeInTheDocument();
    expect(within(article).getByRole('link', { name: new RegExp(en.projects.visit) })).toHaveAttribute('href', loyalx.url);
  });

  test.each(['en', 'ar', 'he'])('every other project is listed under its group, with its links (%s)', async (locale) => {
    const t = CONTENT[locale];
    await visit(locale === 'en' ? '/' : `/${locale}`, locale);
    cvData[locale].projects
      .filter((p) => !p.featured)
      .forEach((project) => {
        const group = screen.getByRole('region', { name: t.projects.groups[project.group] });
        const item = within(group).getByRole('heading', { name: project.name }).closest('li');
        expect(within(item).getByText(project.summary)).toBeInTheDocument();
        project.links.forEach((l) => {
          expect(t.projects.linkLabels[l.type]).toBeTruthy();
          expect(within(item).getByRole('link', { name: new RegExp(t.projects.linkLabels[l.type]) })).toHaveAttribute('href', l.href);
        });
      });
  });

  test('the language switcher links to each language', async () => {
    await visit('/');
    const nav = screen.getByRole('navigation', { name: en.nav.language });
    expect(within(nav).getByRole('link', { name: 'العربية' })).toHaveAttribute('href', '/ar');
    expect(within(nav).getByRole('link', { name: 'עברית' })).toHaveAttribute('href', '/he');
    expect(within(nav).getByRole('link', { name: 'English' })).toHaveAttribute('aria-current', 'true');
  });

  test('the theme toggle switches and remembers the theme', async () => {
    await visit('/');
    await waitFor(() => expect(document.documentElement.dataset.theme).toBe('light'));
    fireEvent.click(screen.getByRole('button', { name: en.nav.toDark }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(window.localStorage.getItem('mohamaddev-theme')).toBe('dark');
    expect(screen.getByRole('button', { name: en.nav.toLight })).toBeInTheDocument();
  });
});

describe('the services page', () => {
  test.each([
    ['/services', 'en'],
    ['/ar/services', 'ar'],
    ['/he/services', 'he'],
  ])('%s renders in its language with its own canonical and alternates', async (path, locale) => {
    const t = CONTENT[locale];
    const heading = await visit(path, locale);
    expect(heading).toHaveTextContent(t.services.title);
    expect(document.title).toBe(t.meta.services.title);
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute('href', `https://www.mohamaddev.com${path}`);
    expect(document.querySelector('link[hreflang="he"]')).toHaveAttribute('href', 'https://www.mohamaddev.com/he/services');
    t.services.process.steps.forEach((s) => expect(screen.getByRole('heading', { name: s.title })).toBeInTheDocument());
    t.services.faq.items.forEach((f) => expect(screen.getByText(f.q)).toBeInTheDocument());
    expect(screen.getByRole('heading', { level: 2, name: t.services.rag.title })).toBeInTheDocument();
    t.services.rag.steps.forEach((s) => expect(screen.getByRole('heading', { level: 4, name: s.title })).toBeInTheDocument());
    t.services.benefits.items.forEach((b) => expect(screen.getByRole('heading', { name: b.title })).toBeInTheDocument());
    t.services.departments.items.forEach((d) => expect(screen.getByText(d.title)).toBeInTheDocument());
  });

  test('the language switcher stays on the services page', async () => {
    await visit('/services');
    const nav = screen.getByRole('navigation', { name: en.nav.language });
    expect(within(nav).getByRole('link', { name: 'العربية' })).toHaveAttribute('href', '/ar/services');
    expect(within(nav).getByRole('link', { name: 'עברית' })).toHaveAttribute('href', '/he/services');
  });

  test('the form offers the company topics', async () => {
    await visit('/services');
    const form = screen.getByRole('form', { name: en.services.contact.formTitle });
    ['analysis', 'build', 'other'].forEach((id) => expect(within(form).getByRole('radio', { name: en.form.topics[id] })).toBeInTheDocument());
    expect(within(form).queryByRole('radio', { name: en.form.topics.role })).not.toBeInTheDocument();
  });

  test('the portfolio does not link to it', async () => {
    await visit('/');
    expect(document.querySelector('a[href*="services"]')).toBeNull();
  });

  test('/my-services lands on it', async () => {
    await visit('/my-services');
    expect(window.location.pathname).toBe('/services');
  });
});

describe('routing', () => {
  test('unknown URLs render a 404 that is not indexed', async () => {
    const heading = await visit('/no-such-page');
    expect(heading).toHaveTextContent(en.notfound.title);
    // eslint-disable-next-line testing-library/no-node-access
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
    // eslint-disable-next-line testing-library/no-node-access
    expect(document.head.querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(0);
  });

  test('unknown URLs under /ar get an Arabic 404', async () => {
    const heading = await visit('/ar/nothing-here', 'ar');
    expect(heading).toHaveTextContent(ar.notfound.title);
  });

  test.each([
    ['/work', '/', '#projects', 'en'],
    ['/about', '/', '#about', 'en'],
    ['/ar/contact', '/ar', '#contact', 'ar'],
    ['/he/work', '/he', '#projects', 'he'],
    ['/apps', '/', '#projects', 'en'],
  ])('old page %s lands on %s%s', async (from, pathname, hash, locale) => {
    await visit(from, locale);
    expect(window.location.pathname).toBe(pathname);
    expect(window.location.hash).toBe(hash);
  });
});
