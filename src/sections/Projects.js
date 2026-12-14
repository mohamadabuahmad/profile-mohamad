import React from 'react';
import { useSite } from '../app/SiteContext';
import { trackEvent } from '../analytics';
import { getCv, GROUPS } from '../data/cv';
import Icon from '../components/Icon';
import Section, { Tags } from './Section';

const Shot = ({ shot }) => (
  <figure className="shot">
    <picture>
      <source type="image/avif" srcSet={`${shot.src}-800.avif 800w, ${shot.src}-1600.avif 1600w`} sizes="(min-width: 1024px) 640px, calc(100vw - 40px)" />
      <img
        src={`${shot.src}-800.webp`}
        srcSet={`${shot.src}-800.webp 800w, ${shot.src}-1600.webp 1600w`}
        sizes="(min-width: 1024px) 640px, calc(100vw - 40px)"
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        loading="lazy"
        decoding="async"
      />
    </picture>
  </figure>
);

const External = ({ href, children, label }) => (
  <a className="text-link" href={href} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('Projects', 'outbound_click', label)}>
    {children}
    <Icon name="arrowUpRight" className="flip" />
  </a>
);

const Projects = () => {
  const { t, locale } = useSite();
  const cv = getCv(locale);
  const p = t.projects;
  const featured = cv.projects.find((x) => x.featured) || cv.projects[0];

  return (
    <Section id="projects">
      <article className="feature" aria-labelledby="feature-title">
        <p className="feature__eyebrow">
          {p.featured} · {featured.kind}
        </p>
        <h3 id="feature-title" className="feature__title">
          <bdi>{featured.name}</bdi>
        </h3>
        <p className="feature__summary">{featured.summary}</p>
        {featured.shots[0] && <Shot shot={featured.shots[0]} />}
        <dl className="case">
          {featured.problem && (
            <div>
              <dt>{p.problem}</dt>
              <dd>{featured.problem}</dd>
            </div>
          )}
          {featured.built && (
            <div>
              <dt>{p.built}</dt>
              <dd>
                <ul className="row__points">
                  {featured.built.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
          {featured.stack && (
            <div>
              <dt>{p.stack}</dt>
              <dd>
                <Tags items={featured.stack} label={p.stack} />
              </dd>
            </div>
          )}
        </dl>
        {featured.url && (
          <p className="feature__link">
            <External href={featured.url} label={featured.id}>
              {p.visit}
              <span className="sr-only"> {t.links.newTab}</span>
            </External>
          </p>
        )}
      </article>

      {GROUPS.map((group) => {
        const items = cv.projects.filter((x) => x.group === group);
        if (!items.length) return null;
        return (
          <section key={group} className="project-group" aria-labelledby={`projects-${group}`}>
            <h3 id={`projects-${group}`} className="sublabel">
              {p.groups[group]}
            </h3>
            <ul className="rows">
              {items.map((project) => (
                <li key={project.id} className="row">
                  <p className="row__aside">{project.kind}</p>
                  <div className="row__body">
                    <h4 className="row__title">
                      <bdi>{project.name}</bdi>
                    </h4>
                    <p className="row__text">{project.summary}</p>
                    <Tags items={project.stack} label={p.stack} />
                    {project.links.length > 0 && (
                      <p className="row__links">
                        {project.links.map((l) => (
                          <External key={l.href} href={l.href} label={`${project.id}:${l.type}`}>
                            {p.linkLabels[l.type]}
                            <span className="sr-only">
                              {' '}
                              ({project.name}) {t.links.newTab}
                            </span>
                          </External>
                        ))}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </Section>
  );
};

export default Projects;
