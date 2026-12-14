import React from 'react';
import { useTheme } from '../App';
import { useSite } from '../app/SiteContext';
import Icon from './Icon';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useSite();
  const label = theme === 'dark' ? t.nav.toLight : t.nav.toDark;

  return (
    <button type="button" className="icon-button" onClick={toggleTheme} aria-label={label} title={label}>
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
    </button>
  );
};

export default ThemeToggle;
