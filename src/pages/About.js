import React from 'react';
import { FiDownload } from 'react-icons/fi';
import { useSite } from '../app/SiteContext';
import { trackEvent } from '../analytics';
import CtaBand from '../components/CtaBand';
import { getCv } from '../data/cv';
import './about.css';

const About = () => {
  const { t, locale } = useSite();
  const cv = getCv(locale);

  return (
    <>
      <section className="ed-hero" aria-labelledby="about-title">
        <div className="ds-wrap ed-about-hero">
          <figure className="ed-portrait">
            <picture>
              <source srcSet={`${process.env.PUBLIC_URL}/profile.webp`} type="image/webp" />
              <img
                src={`${process.env.PUBLIC_URL}/profile_pic.jpg`}
                alt={cv.name}
                width="900"
                height="822"
                loading="eager"
                decoding="async"
              />
            </picture>
          </figure>
          <div>
            <p className="ed-kicker">{cv.location}</p>
            <h1 id="about-title" className="ds-display">{t.about.hero.title}</h1>
            <p className="ed-lede" style={{ marginTop: 8, color: 'var(--text-strong)' }}>{cv.headline}</p>
            <p className="ed-lede" style={{ marginTop: 18 }}>{cv.summary}</p>
            <div className="ds-actions">
              <a
                href={`${process.env.PUBLIC_URL}${cv.pdf}`}
                className="ds-btn ds-btn--primary"
                download
                onClick={() => trackEvent('About', 'cv_download', 'about')}
              >
                <FiDownload aria-hidden="true" /> {cv.labels.download}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="ds-section" aria-labelledby="timeline-title">
        <div className="ds-wrap">
          <h2 id="timeline-title">{cv.labels.experience}</h2>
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

      <section className="ds-section" aria-labelledby="edu-title" style={{ paddingTop: 0 }}>
        <div className="ds-wrap">
          <h2 id="edu-title">{cv.labels.education}</h2>
          <ul className="ed-edu">
            {cv.education.map((item) => (
              <li key={item.credential}>
                <span dir="ltr">{item.period}</span>
                <div>
                  <strong>{item.credential}</strong>
                  <span>{item.org}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ds-section" aria-labelledby="about-tech-title" style={{ paddingTop: 0 }}>
        <div className="ds-wrap">
          <h2 id="about-tech-title">{cv.labels.skills}</h2>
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

      <section className="ds-section" aria-labelledby="languages-title" style={{ paddingTop: 0 }}>
        <div className="ds-wrap">
          <h2 id="languages-title">{cv.labels.languages}</h2>
          <ul className="ed-langs">
            {cv.languages.map((lang) => (
              <li key={lang.name}>
                {lang.name}
                <small>{lang.level}</small>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand source="about" />
    </>
  );
};

export default About;
