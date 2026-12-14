import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { useSite } from '../app/SiteContext';
import { trackEvent } from '../analytics';
import CtaBand from '../components/CtaBand';
import { getCv } from '../data/cv';
import './work.css';

const Work = () => {
  const { t, locale } = useSite();
  const cv = getCv(locale);

  return (
    <>
      <section className="ed-hero" aria-labelledby="work-title">
        <div className="ds-wrap">
          <p className="ed-kicker">{cv.location}</p>
          <h1 id="work-title" className="ds-display">{t.work.hero.title}</h1>
          <p className="ed-lede">{cv.summary}</p>
        </div>
      </section>

      <div className="ds-wrap">
        {cv.projects.map((project) => {
          const shot = project.shots[0];
          return (
            <article key={project.id} id={project.id} className="ed-project" aria-labelledby={`${project.id}-title`}>
              <div>
                <p className="ed-project__kicker">
                  {project.featured ? `${cv.labels.featured} · ` : ''}{project.kind}
                </p>
                <h2 id={`${project.id}-title`}>{project.name}</h2>
                <p>{project.summary}</p>
                {project.url && (
                  <p style={{ marginTop: 18 }}>
                    <a
                      className="ds-link"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('Work', 'project_click', `${locale}:${project.id}`)}
                    >
                      {cv.labels.viewSite} <FiArrowUpRight className="ds-arrow" aria-hidden="true" />
                    </a>
                  </p>
                )}
              </div>
              {shot && (
                <figure className="ed-shot">
                  <img
                    src={`${shot.src}.webp`}
                    srcSet={`${shot.src}.webp 1400w, ${shot.src}@2x.webp 2400w`}
                    sizes="(min-width: 900px) 56vw, 100vw"
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    loading={project.featured ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <figcaption><bdi dir="ltr">loyalx.co</bdi></figcaption>
                </figure>
              )}
            </article>
          );
        })}
      </div>

      <CtaBand source="work" />
    </>
  );
};

export default Work;
