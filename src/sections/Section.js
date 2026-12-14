import React from 'react';
import { useSite } from '../app/SiteContext';

// A labelled region of the page. The heading doubles as the section's small label.
const Section = ({ id, children, className = '' }) => {
  const { t } = useSite();
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section__label">
        {t.nav.links[id]}
      </h2>
      {children}
    </section>
  );
};

export const Tags = ({ items, label }) =>
  items && items.length ? (
    <ul className="tags" aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <bdi>{item}</bdi>
        </li>
      ))}
    </ul>
  ) : null;

export default Section;
