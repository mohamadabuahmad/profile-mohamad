import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { useSite } from '../app/SiteContext';
import { trackEvent } from '../analytics';
import CtaBand from '../components/CtaBand';
import { getCv } from '../data/cv';
import './home.css';

const Home = () => {
  const { t, path, locale } = useSite();
  const cv = getCv(locale);
  const h = t.home;
  const featured = cv.projects.find((p) => p.featured) || cv.projects[0];
  const rest = cv.projects.filter((p) => p !== featured);
  const shot = featured.shots[0];

  return (
    <>
      <section className="ed-hero" aria-labelledby="home-title">
        <div className="ds-wrap ed-hero__grid">
          <div>
            <p className="ed-kicker">{cv.location}</p>
            <h1 id="home-title" className="ds-display">{h.hero.title}</h1>
            <p className="ed-lede" style={{ marginTop: 22 }}>{cv.summary}</p>
            <div className="ds-actions">
              <Link
                to={path('contact')}
                className="ds-btn ds-btn--primary"
                onClick={() => trackEvent('Site', 'cta_click', 'home_hero_primary')}
              >
                {h.hero.primary} <FiArrowRight className="ds-arrow" aria-hidden="true" />
              </Link>
              <Link
                to={path('work')}
                className="ds-btn ds-btn--ghost"
                onClick={() => trackEvent('Site', 'cta_click', 'home_hero_secondary')}
              >
                {h.hero.secondary}
              </Link>
            </div>
          </div>
          <aside className="ed-aside">
            <p className="ed-aside__name">{cv.name}</p>
            <dl className="ed-meta">
              <div>
                <dt>{cv.labels.languages}</dt>
                <dd>
                  {cv.languages.map((lang) => (
                    <span key={lang.name} style={{ display: 'block' }}>
                      {lang.name} — {lang.level}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>{t.contact.direct.email}</dt>
                <dd><a href={`mailto:${cv.email}`}><bdi dir="ltr">{cv.email}</bdi></a></dd>
              </div>
              <div>
                <dt>{cv.labels.download}</dt>
                <dd>
                  <a href={`${process.env.PUBLIC_URL}${cv.pdf}`} download onClick={() => trackEvent('Home', 'cv_download', 'hero')}>
                    PDF
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="ds-section" aria-labelledby="home-work-title" style={{ paddingTop: 'clamp(48px, 6vw, 80px)' }}>
        <div className="ds-wrap">
          <h2 id="home-work-title">{cv.labels.projects}</h2>

          <article className="ed-project">
            <div>
              <p className="ed-project__kicker">{cv.labels.featured} · {featured.kind}</p>
              <h3>{featured.name}</h3>
              <p>{featured.summary}</p>
              {featured.url && (
                <p style={{ marginTop: 16 }}>
                  <a className="ds-link" href={featured.url} target="_blank" rel="noopener noreferrer">
                    {cv.labels.viewSite} <FiArrowRight className="ds-arrow" aria-hidden="true" />
                  </a>
                </p>
              )}
            </div>
            {shot && (
              <figure className="ed-shot">
                <img
                  src={`${shot.src}.webp`}
                  srcSet={`${shot.src}.webp 1400w, ${shot.src}@2x.webp 2400w`}
                  sizes="(min-width: 900px) 58vw, 100vw"
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="eager"
                  decoding="async"
                />
                <figcaption><bdi dir="ltr">loyalx.co</bdi></figcaption>
              </figure>
            )}
          </article>

          {rest.map((project) => (
            <article key={project.id} className="ed-project">
              <div>
                <p className="ed-project__kicker">{project.kind}</p>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ds-section" aria-labelledby="home-exp-title" style={{ paddingTop: 0 }}>
        <div className="ds-wrap">
          <h2 id="home-exp-title" className="ed-section-head">{cv.labels.experience}</h2>
          {cv.experience.map((job) => (
            <article key={`${job.role}-${job.period}`} className="ed-job">
              <p className="ed-job__period" dir="ltr">{job.period}</p>
              <div>
                <h3>{job.role}</h3>
                {job.org ? <p className="ed-job__org" dir="ltr">{job.org}</p> : null}
                <ul>
                  {job.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ds-section" aria-labelledby="home-skills-title" style={{ paddingTop: 0 }}>
        <div className="ds-wrap">
          <h2 id="home-skills-title">{cv.labels.skills}</h2>
          <dl className="ed-skills">
            {cv.skills.map((group) => (
              <div key={group.label} className="ed-skill">
                <dt>{group.label}</dt>
                <dd dir="ltr">{group.items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand source="home" />
    </>
  );
};

export default Home;
