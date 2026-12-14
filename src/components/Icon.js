import React from 'react';

// The handful of icons the site uses, inline (no icon library). 16px, stroke = currentColor.
const PATHS = {
  arrowUpRight: <path d="M5 11 11 5M6 5h5v5" />,
  arrowDown: <path d="M8 3v10M4 9l4 4 4-4" />,
  arrowUp: <path d="M8 13V3M4 7l4-4 4 4" />,
  mail: (
    <>
      <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
      <path d="m2.5 4.5 5.5 4 5.5-4" />
    </>
  ),
  sun: (
    <>
      <circle cx="8" cy="8" r="3" />
      <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" />
    </>
  ),
  moon: <path d="M13.5 9.5A5.5 5.5 0 1 1 6.5 2.5a4.5 4.5 0 0 0 7 7Z" />,
};

const FILLED = {
  github: (
    <path d="M8 .2a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.77-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 .2Z" />
  ),
  linkedin: (
    <path d="M13.63 1H2.37C1.6 1 1 1.6 1 2.33v11.34C1 14.4 1.6 15 2.37 15h11.26c.76 0 1.37-.6 1.37-1.33V2.33C15 1.6 14.39 1 13.63 1ZM5.15 12.93H3.17V6.25h1.98v6.68ZM4.16 5.34a1.15 1.15 0 1 1 0-2.3 1.15 1.15 0 0 1 0 2.3Zm8.77 7.59h-1.98V9.68c0-.78-.01-1.77-1.08-1.77-1.08 0-1.25.84-1.25 1.71v3.31H6.65V6.25h1.9v.91h.03c.26-.5.91-1.08 1.88-1.08 2.01 0 2.38 1.32 2.38 3.04v3.81Z" />
  ),
};

const Icon = ({ name, size = 16, className }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 16 16"
    aria-hidden="true"
    focusable="false"
    fill={FILLED[name] ? 'currentColor' : 'none'}
    stroke={FILLED[name] ? 'none' : 'currentColor'}
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {FILLED[name] || PATHS[name]}
  </svg>
);

export default Icon;
