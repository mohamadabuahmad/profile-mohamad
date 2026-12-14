import React from 'react';
import ReactDOM from 'react-dom/client';
// Self-hosted fonts. Each @font-face has a unicode-range, so a page only downloads
// the faces its text actually uses (Arabic and Hebrew faces stay off English pages).
// Arabic ships 400 and 600 only; medium (500) text uses the 600 face.
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/heebo/wght.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import './styles/site.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
