import { createContext, useContext } from 'react';
import { LOCALES, homePath } from '../i18n/locales';

// The active locale and its UI strings, for any component on the page.
const SiteContext = createContext({ locale: 'en', t: {} });

export const SiteProvider = SiteContext.Provider;

export const useSite = () => {
  const value = useContext(SiteContext);
  return {
    ...value,
    dir: LOCALES[value.locale].dir,
    home: (locale = value.locale) => homePath(locale),
    // The current page in another language (the portfolio or the services page).
    here: (locale = value.locale) => (value.pathFor || homePath)(locale),
  };
};

export default SiteContext;
