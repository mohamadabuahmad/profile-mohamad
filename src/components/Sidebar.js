import React from 'react';
import { useSite } from '../app/SiteContext';
import { SECTIONS, SITE } from '../i18n/locales';
import { trackEvent } from '../analytics';
import { getCv } from '../data/cv';
import Icon from './Icon';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';

// "Software Engineer | SQL, Data Integration & Backend Engineering" → role and specialism on two lines.
const splitHeadline = (headline) => {
  const [role, ...rest] = headline.split(/\s*\|\s*/);
  return [role, rest.join(' · ')];
};

const Sidebar = ({ active }) => {
  const { t, locale } = useSite();
  const cv = getCv(locale);
  const [role, focus] = splitHeadline(cv.headline);

  return (
    <header className="side">
      <div className="side__inner">
        <div className="side__bar">
          <picture>
            <source type="image/avif" srcSet="/me-96.avif 1x, /me-192.avif 2x" />
            <img className="avatar" src="/me-96.webp" srcSet="/me-96.webp 1x, /me-192.webp 2x" width="48" height="48" alt={t.nav.photoAlt} />
          </picture>
          <div className="side__controls">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>

        <h1 className="side__name">{cv.name}</h1>
        <p className="side__role">
          <span>{role}</span>
          {focus && <span className="side__focus">{focus}</span>}
        </p>
        <p className="side__statement">{t.statement}</p>

        <nav className="side__nav" aria-label={t.nav.sections}>
          <ul>
            {SECTIONS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
                  {t.nav.links[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <ul className="side__links">
        <li>
          <a href={`mailto:${SITE.email}`} onClick={() => trackEvent('Contact', 'email_click', 'sidebar')}>
            <Icon name="mail" />
            <bdi dir="ltr">{SITE.email}</bdi>
          </a>
        </li>
        <li>
          <a href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('Contact', 'social_click', 'linkedin')}>
            <Icon name="linkedin" />
            {t.links.linkedin}
            <span className="sr-only"> {t.links.newTab}</span>
          </a>
        </li>
        <li>
          <a href={SITE.social.github} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('Contact', 'social_click', 'github')}>
            <Icon name="github" />
            {t.links.github}
            <span className="sr-only"> {t.links.newTab}</span>
          </a>
        </li>
        <li>
          <a href={cv.pdf} download className="side__cv" onClick={() => trackEvent('Contact', 'cv_download', 'sidebar')}>
            <Icon name="arrowDown" />
            {t.links.cv}
            <span className="side__meta">{t.links.cvMeta}</span>
          </a>
        </li>
      </ul>
    </header>
  );
};

export default Sidebar;
