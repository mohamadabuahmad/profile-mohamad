import React from 'react';
import { Link } from 'react-router-dom';
import { LOCALES, LOCALE_ORDER } from '../i18n/locales';
import { trackEvent } from '../analytics';
import { useSite } from '../app/SiteContext';

// EN · ع · ע — this page in each language.
const LanguageSwitcher = () => {
  const { locale, t, here } = useSite();

  return (
    <nav className="lang" aria-label={t.nav.language}>
      <ul>
        {LOCALE_ORDER.map((code) => (
          <li key={code}>
            <Link
              to={here(code)}
              lang={code}
              hrefLang={code}
              aria-current={code === locale ? 'true' : undefined}
              onClick={() => code !== locale && trackEvent('Site', 'language_switch', `${locale}->${code}`)}
            >
              {/* Short form on screen, full name for assistive tech. */}
              <span aria-hidden="true">{LOCALES[code].short}</span>
              <span className="sr-only">{LOCALES[code].name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default LanguageSwitcher;
