import React from 'react';
import { useSite } from '../app/SiteContext';
import { trackEvent } from '../analytics';
import { getCv } from '../data/cv';
import Icon from '../components/Icon';
import Section, { Tags } from './Section';

// "Full Stack & Mobile Developer — Backend, Data Integration & Automation" → title + specialism.
const splitRole = (role) => {
  const [title, ...rest] = role.split(' — ');
  return [title, rest.join(' — ')];
};

const Experience = () => {
  const { t, locale } = useSite();
  const cv = getCv(locale);

  return (
    <Section id="experience">
      <ol className="rows">
        {cv.experience.map((job) => {
          const [title, specialism] = splitRole(job.role);
          const bullets = job.highlights ? job.highlights.map((i) => job.bullets[i]) : job.bullets;
          return (
            <li key={`${job.role}-${job.period}`} className="row">
              <p className="row__aside">
                <bdi>{job.period}</bdi>
              </p>
              <div className="row__body">
                <h3 className="row__title">
                  {title}
                  {job.org && (
                    <>
                      <span className="row__sep" aria-hidden="true"> · </span>
                      <span className="row__org">
                        <bdi>{job.org}</bdi>
                      </span>
                    </>
                  )}
                </h3>
                {specialism && <p className="row__sub">{specialism}</p>}
                <ul className="row__points">
                  {bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <Tags items={job.tags} />
              </div>
            </li>
          );
        })}
      </ol>
      <p className="section__more">
        <a className="text-link" href={cv.pdf} download onClick={() => trackEvent('Contact', 'cv_download', 'experience')}>
          {t.experience.cvLink}
          <Icon name="arrowDown" />
        </a>
      </p>
    </Section>
  );
};

export default Experience;
