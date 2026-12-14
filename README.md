# mohamaddev.com

Personal site of Mohamad Abu Ahmad — Software Engineer, SQL, Data Integration & Backend Engineering.
One page in English, Arabic and Hebrew (`/`, `/ar`, `/he`), plus a services landing page for companies (`/services`, `/ar/services`, `/he/services`) that the portfolio does not link to.

- CV facts: `src/data/cv.js` (the single source; the PDF is `public/Mohamad-Abu-Ahmad-CV.pdf`)
- UI copy: `src/content/{en,ar,he}.json`
- Styles: `src/styles/site.css` — design notes in `docs/design.md`

## Scripts

```sh
npm start                      # dev server
npm test -- --watchAll=false   # tests
npm run build                  # production build + per-language HTML (scripts/prerender-seo.js)
```

## Contact form

The form sends through EmailJS. Put the keys in a local `.env` (never committed):

```
REACT_APP_EMAILJS_SERVICE_ID=
REACT_APP_EMAILJS_TEMPLATE_ID=
REACT_APP_EMAILJS_USER_ID=
```

On Vercel, set the same three variables in the project settings.
