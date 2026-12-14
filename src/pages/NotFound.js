import React from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import { useSite } from '../app/SiteContext';
import { getCv } from '../data/cv';

const Body = () => {
  const { t, locale, home } = useSite();
  const n = t.notfound;
  const cv = getCv(locale);

  return (
    <main id="main" tabIndex={-1} className="notfound">
      <p className="notfound__code">{n.code}</p>
      <h1 className="notfound__title">{n.title}</h1>
      <p className="notfound__text">{n.text}</p>
      <p>
        <Link className="button button--primary" to={home()}>
          {n.home}
        </Link>
      </p>
      <p className="notfound__sig">
        <bdi>{cv.name}</bdi> · {cv.headline}
      </p>
    </main>
  );
};

const NotFound = ({ locale }) => (
  <PageShell locale={locale} meta="notfound">
    <Body />
  </PageShell>
);

export default NotFound;
