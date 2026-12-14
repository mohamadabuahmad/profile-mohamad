import React from 'react';
import { useSite } from '../app/SiteContext';
import { getCv } from '../data/cv';
import Section from './Section';

const Skills = () => {
  const { locale } = useSite();
  const cv = getCv(locale);

  return (
    <Section id="skills">
      <dl className="skills">
        {cv.skills.map((group) => (
          <div key={group.label} className="skills__row">
            <dt>{group.label}</dt>
            <dd>
              <ul className="inline-list">
                {group.items.map((item) => (
                  <li key={item}>
                    <bdi>{item}</bdi>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};

export default Skills;
