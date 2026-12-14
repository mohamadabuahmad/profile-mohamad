import React from 'react';
import { useSite } from '../app/SiteContext';
import { getCv } from '../data/cv';
import Icon from './Icon';

const Footer = () => {
  const { t, locale } = useSite();
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} <bdi>{getCv(locale).name}</bdi>
      </p>
      <a className="text-link" href="#top">
        {t.footer.top}
        <Icon name="arrowUp" />
      </a>
    </footer>
  );
};

export default Footer;
