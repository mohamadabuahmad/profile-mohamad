import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AppRouter from './router';
import { initGA, logPageView } from './analytics';

const ThemeContext = createContext({ theme: 'light', toggleTheme: () => {} });

export const useTheme = () => useContext(ThemeContext);

export const THEME_KEY = 'mohamaddev-theme';

// public/index.html sets data-theme before first paint (saved choice, else the system
// preference), so there is no flash. This reads what it decided.
const initialTheme = () => {
  const preset = document.documentElement.dataset.theme;
  if (preset === 'light' || preset === 'dark') return preset;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const savedTheme = () => {
  try {
    return window.localStorage.getItem(THEME_KEY);
  } catch (error) {
    return null;
  }
};

const App = () => {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Until the visitor picks a theme, follow the system setting as it changes.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      if (!savedTheme()) setTheme(e.matches ? 'dark' : 'light');
    };
    media.addEventListener?.('change', onChange);
    return () => media.removeEventListener?.('change', onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((previous) => {
      const next = previous === 'light' ? 'dark' : 'light';
      try {
        window.localStorage.setItem(THEME_KEY, next);
      } catch (error) {
        // Storage blocked: the toggle still works for this visit.
      }
      return next;
    });
  }, []);

  // Analytics loads a large third-party script; start it once the page has loaded and the
  // browser is idle, so it never competes with the first render.
  useEffect(() => {
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      initGA();
      logPageView();
    };
    const whenIdle = () => (window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 3000 }) : setTimeout(start, 1500));
    if (document.readyState === 'complete') whenIdle();
    else window.addEventListener('load', whenIdle, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener('load', whenIdle);
    };
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <AppRouter />
    </ThemeContext.Provider>
  );
};

export default App;
