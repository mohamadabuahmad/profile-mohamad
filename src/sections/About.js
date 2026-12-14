import React from 'react';
import { useSite } from '../app/SiteContext';
import { getCv } from '../data/cv';
import Section from './Section';

const About = () => {
  const { t, locale } = useSite();
  const cv = getCv(locale);
  const degree = cv.education[0];

  return (
    <Section id="about">
      <div className="prose">
        {t.about.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <dl className="facts">
        <div>
          <dt>{t.about.facts.based}</dt>
          <dd>{cv.location}</dd>
        </div>
        <div>
          <dt>{t.about.facts.education}</dt>
          <dd>
            {degree.credential}, {degree.org} <span className="muted">· <bdi>{degree.period}</bdi></span>
          </dd>
        </div>
        <div>
          <dt>{t.about.facts.languages}</dt>
          <dd>{cv.languages.map((l) => `${l.name} (${l.level})`).join(locale === 'ar' ? '، ' : ', ')}</dd>
        </div>
      </dl>
    </Section>
  );
};

export default About;
