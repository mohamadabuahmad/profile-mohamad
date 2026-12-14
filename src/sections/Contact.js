import React from 'react';
import { useSite } from '../app/SiteContext';
import { SITE } from '../i18n/locales';
import { trackEvent } from '../analytics';
import LeadForm from '../components/LeadForm';
import Section from './Section';

const Contact = () => {
  const { t } = useSite();
  const c = t.contact;

  return (
    <Section id="contact">
      <p className="contact__title">{c.title}</p>
      <p className="contact__lede">{c.lede}</p>
      <p className="contact__email">
        <a href={`mailto:${SITE.email}`} onClick={() => trackEvent('Contact', 'email_click', 'contact')}>
          <bdi dir="ltr">{SITE.email}</bdi>
        </a>
      </p>
      <div className="panel">
        <h3 id="contact-form-title" className="panel__title">
          {c.formTitle}
        </h3>
        <LeadForm headingId="contact-form-title" />
      </div>
    </Section>
  );
};

export default Contact;
