import React, { useCallback, useMemo, useState } from 'react';
import { FiArrowRight, FiMail, FiPhone } from 'react-icons/fi';
import useReducedMotion from '../../hooks/useReducedMotion';
import { trackEvent } from '../../analytics';
import { SITE } from '../../i18n/locales';
import { getCv } from '../../data/cv';
import { ServicesTextProvider } from './i18n';
import Faq from './components/Faq';
import LeadForm from '../../components/LeadForm';
import StickyCta from './components/StickyCta';

// Freelance-facing page. Facts come from src/data/cv.js. The form and
// the short questions around it stay in the services locale files.
const ServicesPage = ({ locale = 'en', content: t }) => {
  const [preset, setPreset] = useState(null);
  const reduced = useReducedMotion();
  const text = useMemo(() => ({ t, locale }), [t, locale]);
  const cv = getCv(locale);

  const requestService = useCallback(
    (e, { need, note, source }) => {
      e.preventDefault();
      trackEvent('Services', source === 'hero' || source === 'sticky' ? 'cta_click' : 'service_cta_click', source);
      if (need || note) setPreset({ need, note, source, nonce: Date.now() });
      document.getElementById('start')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      document.getElementById('start-form-title')?.focus({ preventScroll: true });
    },
    [reduced]
  );

  return (
    <ServicesTextProvider value={text}>
      <>
        <section id="ds-hero" className="ed-hero" aria-labelledby="ds-h1">
          <div className="ds-wrap ed-hero__grid">
            <div>
              <p className="ed-kicker">{t.hero.eyebrow}</p>
              <h1 id="ds-h1" className="ds-display">{t.hero.title}</h1>
              <p className="ed-lede" style={{ marginTop: 20 }}>{t.hero.lede}</p>
              <div className="ds-actions">
                <a href="#start" className="ds-btn ds-btn--primary" onClick={(e) => requestService(e, { source: 'hero' })}>
                  {t.hero.cta} <FiArrowRight className="ds-arrow" aria-hidden="true" />
                </a>
                <a href="#focus" className="ds-btn ds-btn--ghost">{t.hero.ctaSecondary}</a>
              </div>
            </div>
            <aside className="ed-aside">
              <p className="ed-aside__name">{cv.name}</p>
              <dl className="ed-meta">
                <div>
                  <dt>{cv.headline}</dt>
                  <dd>{cv.location}</dd>
                </div>
                <div>
                  <dt>{cv.labels.languages}</dt>
                  <dd>{cv.languages.map((l) => l.name).join(' · ')}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="focus" className="ds-section" aria-labelledby="focus-title">
          <div className="ds-wrap">
            <h2 id="focus-title">{cv.labels.focus}</h2>
            <p className="ed-lede" style={{ margin: '12px 0 8px' }}>{cv.summary}</p>
            <ol className="ed-focus">
              {cv.focus.map((item, i) => (
                <li key={item.id}>
                  <span className="ed-focus__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{item.label}</h3>
                    <p>{item.text}</p>
                    <a
                      href="#start"
                      className="ds-link"
                      onClick={(e) => requestService(e, { need: item.id, source: `service_${item.id}` })}
                    >
                      {item.cta} <FiArrowRight className="ds-arrow" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="ds-section" aria-labelledby="skills-title" style={{ paddingTop: 0 }}>
          <div className="ds-wrap">
            <h2 id="skills-title">{cv.labels.skills}</h2>
            <dl className="ed-skills">
              {cv.skills.map((group) => (
                <div key={group.label} className="ed-skill">
                  <dt>{group.label}</dt>
                  <dd dir="ltr">{group.items.join(' · ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="ds-section" aria-labelledby="faq-title" style={{ paddingTop: 0 }}>
          <div className="ds-wrap">
            <h2 id="faq-title">{t.faq.title}</h2>
            <Faq />
          </div>
        </section>

        <section id="start" className="ds-section ds-closing" aria-labelledby="closing-title">
          <div className="ds-wrap ds-contact__grid">
            <div>
              <p className="ed-kicker">{t.closing.eyebrow}</p>
              <h2 id="closing-title" className="ds-h2">{t.closing.title}</h2>
              <p className="ed-lede" style={{ marginTop: 16 }}>{t.closing.text}</p>
              <h3 className="ds-micro" style={{ marginTop: 28 }}>{t.closing.nextTitle}</h3>
              <ol className="ds-next">
                {t.closing.next.map((n) => <li key={n}>{n}</li>)}
              </ol>
              <div className="ds-direct" style={{ marginTop: 20 }}>
                <p className="ds-micro">{t.closing.directTitle}</p>
                <a href={`mailto:${SITE.email}`} onClick={() => trackEvent('Services', 'contact_click', 'email')}>
                  <FiMail aria-hidden="true" /> <bdi dir="ltr">{SITE.email}</bdi>
                </a>
                <a href={SITE.phone.href} onClick={() => trackEvent('Services', 'contact_click', 'phone')}>
                  <FiPhone aria-hidden="true" /> <bdi dir="ltr">{SITE.phone.label}</bdi>
                </a>
              </div>
            </div>
            <div>
              <h3 id="start-form-title" className="ds-form__heading" tabIndex={-1}>{t.closing.formTitle}</h3>
              <LeadForm preset={preset} headingId="start-form-title" source="services" />
            </div>
          </div>
        </section>

        <StickyCta heroId="ds-hero" formId="start" onRequest={requestService} />
      </>
    </ServicesTextProvider>
  );
};

export default ServicesPage;
