# Site design

One page per language (`/`, `/ar`, `/he`). A sticky left column says who this is;
the right column scrolls through About, Experience, Projects, Skills and Contact.
On phones it is a single column and the section labels stay pinned while you read.

## Type

- **Inter Variable** (self-hosted via `@fontsource-variable/inter`) for all Latin text,
  in every language, so names and tools look the same on all three pages.
- **IBM Plex Sans Arabic** (400, 600) and **Heebo Variable** for Arabic and Hebrew.
  Each `@font-face` has a `unicode-range`: a page downloads only the faces it uses.
- The system monospace stack, at 12px uppercase, for small English labels and dates
  only. Arabic and Hebrew labels stay in the sans face (no case, no tracking).
- Scale: 13 / 15 / 16 / 20 / 28 / 40px. Body 16px, line length ≤ 68ch.

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#fafaf9` | `#0c0c0d` | page |
| `--surface` | `#ffffff` | `#131315` | form panel, screenshot frame |
| `--text` | `#18181b` | `#ececee` | headings, primary text |
| `--text-2` | `#52525b` | `#a1a1aa` | body copy |
| `--text-3` | `#66666e` | `#8d8d96` | labels, dates, meta |
| `--line` | `#e7e5e4` | `#232326` | 1px dividers |
| `--accent` | `#0f766e` | `#5cc8b8` | links, focus ring, active nav only |

All text pairs meet WCAG AA. The theme follows the system until the visitor uses the
toggle; `public/index.html` applies it before first paint.

## Layout and spacing

- 8px grid. Container max 1200px; desktop grid 5fr / 7fr with an 80px gap.
- Rows (experience, projects, skills, facts) share a 152px label column.
- Logical properties everywhere (`margin-inline`, `inset-inline-start`, …), so RTL
  needs no separate stylesheet. Only the ↗ arrow is mirrored.

## Motion

One 400ms fade on the content column at load. Hover changes colour or background
only. Nothing animates on scroll; `prefers-reduced-motion` turns the fade and smooth
scrolling off.

## Content

CV facts come from `src/data/cv.js` only. UI copy is in `src/content/{en,ar,he}.json`.
Screenshots: `public/work/<name>-{800,1600}.{avif,webp}`.

## Services page (`/services`)

A separate landing page for companies that want custom AI: it is shared by link and
is not linked from the portfolio. Same tokens and fonts; one column with a slim top bar
(name → portfolio, language, theme). The hero sits beside one worked example (a
before/after of a customer email), labelled as an illustration, not a client case.
Then: why AI pays off for any business (6 benefits), where it fits by department, what
I build, a plain explanation of RAG (what it is, 4 steps, what it gives a company, and a
second call to action), process (4 numbered steps), how I build it, who you'll work
with, questions, and the contact form with company-specific topics. Copy lives in
`src/content/<locale>.json` under `services`; it states no clients, prices or results.
