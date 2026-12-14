import React from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Services from './pages/Services';
import NotFound from './pages/NotFound';
import { LEGACY, LOCALES, LOCALE_ORDER, homePath, servicesPath } from './i18n/locales';

// The portfolio and the services page in each language. Links from the old multi-page site land on the matching
// section (vercel.json does the same with real 308s; these cover local dev and
// any host without redirects).
const AppRouter = () => (
  <Router basename={process.env.PUBLIC_URL}>
    <Routes>
      {LOCALE_ORDER.map((locale) => (
        <React.Fragment key={locale}>
          <Route path={homePath(locale)} element={<Home locale={locale} />} />
          <Route path={servicesPath(locale)} element={<Services locale={locale} />} />
          {Object.entries(LEGACY).map(([page, section]) => (
            <Route
              key={page}
              path={`${LOCALES[locale].prefix}/${page}`}
              element={<Navigate to={`${homePath(locale)}#${section}`} replace />}
            />
          ))}
          {LOCALES[locale].prefix && <Route path={`${LOCALES[locale].prefix}/*`} element={<NotFound locale={locale} />} />}
        </React.Fragment>
      ))}
      <Route path="/apps" element={<Navigate to="/#projects" replace />} />
      <Route path="/my-services" element={<Navigate to="/services" replace />} />
      <Route path="*" element={<NotFound locale="en" />} />
    </Routes>
  </Router>
);

export default AppRouter;
