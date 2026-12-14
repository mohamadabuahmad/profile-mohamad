import React, { useEffect, useRef, useState } from 'react';
import { trackEvent } from '../analytics';
import { LOCALES, SITE, homePath, servicesPath } from '../i18n/locales';
import { fill, plural } from '../i18n/format';
import { useSite } from '../app/SiteContext';

export const TOPIC_IDS = ['role', 'project', 'other'];
// The services page asks companies a different question.
export const SERVICE_TOPIC_IDS = ['analysis', 'build', 'other'];
const EMPTY = { name: '', company: '', email: '', topic: '', message: '', website: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FIELD_ORDER = ['name', 'email', 'topic', 'message'];

// Returns error keys; the visible messages come from the active locale.
export const validate = (v, topics = TOPIC_IDS) => {
  const errors = {};
  if (v.name.trim().length < 2) errors.name = true;
  if (!EMAIL_RE.test(v.email.trim())) errors.email = true;
  if (!topics.includes(v.topic)) errors.topic = true;
  if (v.message.trim().length < 10) errors.message = true;
  return errors;
};

// The email is for Mohamad, so it is always written in English, whatever language the
// visitor used — with that language noted. The keys match the existing EmailJS template;
// `phone` and `budget` are no longer asked for and are sent empty.
const TOPIC_LABELS = {
  role: 'A role',
  project: 'A project',
  other: 'Something else',
  analysis: 'AI: analyse our work',
  build: 'AI: build a specific tool',
};

export const buildEmail = (v, locale = 'en', source = 'home') => {
  const topic = TOPIC_LABELS[v.topic] || '';
  const path = source === 'services' ? servicesPath(locale) : homePath(locale);
  return {
    name: v.name.trim(),
    email: v.email.trim(),
    reply_to: v.email.trim(),
    phone: '',
    company: v.company.trim(),
    service: topic,
    budget: '',
    language: LOCALES[locale].name,
    message: [
      `New message — mohamaddev.com${path === '/' ? '' : path}`,
      '',
      `About: ${topic}`,
      `Company: ${v.company.trim() || '—'}`,
      `Language: ${LOCALES[locale].name}`,
      '',
      v.message.trim(),
    ].join('\n'),
  };
};

const send = async (params) => {
  // Loaded on submit only: most visitors never send the form.
  const { default: emailjs } = await import(/* webpackChunkName: "emailjs" */ 'emailjs-com');
  return emailjs.send(
    process.env.REACT_APP_EMAILJS_SERVICE_ID,
    process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
    params,
    process.env.REACT_APP_EMAILJS_USER_ID
  );
};

const LeadForm = ({ headingId, topics = TOPIC_IDS, source = 'home', messageHint }) => {
  const { t, locale } = useSite();
  const f = t.form;
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [summary, setSummary] = useState('');
  const started = useRef(false);
  const fields = useRef({});
  const resultRef = useRef(null);

  useEffect(() => {
    if (status === 'success' || status === 'error') resultRef.current?.focus();
  }, [status]);

  const errors = validate(values, topics);
  const show = (name) => touched[name] && errors[name];
  const error = (name) =>
    show(name) && (
      <p id={`${name}-error`} className="field__error">
        {f.errors[name]}
      </p>
    );
  const describedBy = (name, hint) => [hint, show(name) ? `${name}-error` : null].filter(Boolean).join(' ') || undefined;

  const set = (name) => (e) => setValues((v) => ({ ...v, [name]: e.target.value }));
  const blur = (name) => () => setTouched((tch) => ({ ...tch, [name]: true }));

  const onFocusCapture = () => {
    if (started.current) return;
    started.current = true;
    trackEvent('Contact', 'form_start', `${source}:${locale}`);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const found = Object.keys(errors);
    if (found.length) {
      setTouched({ name: true, email: true, topic: true, message: true });
      setSummary(plural(f.summary, found.length, locale));
      fields.current[FIELD_ORDER.find((k) => errors[k])]?.focus();
      return;
    }
    setSummary('');
    if (values.website) {
      // Honeypot filled in: almost certainly a bot. Pretend it worked, send nothing.
      setStatus('success');
      return;
    }
    setStatus('sending');
    trackEvent('Contact', 'form_submit', `${source}:${locale}:${values.topic}`);
    try {
      await send(buildEmail(values, locale, source));
      trackEvent('Contact', 'form_success', `${source}:${locale}:${values.topic}`);
      setStatus('success');
    } catch (err) {
      trackEvent('Contact', 'form_error', `${locale}:${err?.status || 'unknown'}`);
      setStatus('error');
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setTouched({});
    setStatus('idle');
  };

  if (status === 'success') {
    const first = values.name.trim().split(/\s+/)[0];
    const email = values.email.trim();
    return (
      <div className="form form--done" role="status">
        <h3 className="form__done-title" tabIndex={-1} ref={resultRef}>
          {first ? fill(f.successTitleNamed, { first: <bdi>{first}</bdi> }) : f.successTitle}
        </h3>
        <p>{fill(f.successBody, { to: email ? fill(f.successTo, { email: <bdi dir="ltr">{email}</bdi> }) : '' })}</p>
        <button type="button" className="text-link" onClick={reset}>
          {f.another}
        </button>
      </div>
    );
  }

  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(f.mailSubject)}&body=${encodeURIComponent(values.message)}`;

  return (
    <form className="form" aria-labelledby={headingId} onSubmit={onSubmit} onFocusCapture={onFocusCapture} noValidate>
      <div className="form__grid">
        <div className="field">
          <label htmlFor="cf-name">{f.name}</label>
          <input
            id="cf-name"
            ref={(el) => (fields.current.name = el)}
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={set('name')}
            onBlur={blur('name')}
            aria-invalid={!!show('name')}
            aria-describedby={describedBy('name')}
            required
          />
          {error('name')}
        </div>

        <div className="field">
          <label htmlFor="cf-email">{f.email}</label>
          <input
            id="cf-email"
            ref={(el) => (fields.current.email = el)}
            type="email"
            name="email"
            dir="ltr"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={set('email')}
            onBlur={blur('email')}
            aria-invalid={!!show('email')}
            aria-describedby={describedBy('email')}
            required
          />
          {error('email')}
        </div>
      </div>

      <div className="field">
        <label htmlFor="cf-company">
          {f.company} <span className="field__opt">({f.optional})</span>
        </label>
        <input id="cf-company" name="company" autoComplete="organization" value={values.company} onChange={set('company')} />
      </div>

      <fieldset className="field" aria-describedby={show('topic') ? 'topic-error' : undefined}>
        <legend>{f.topicLegend}</legend>
        <div className="choices">
          {topics.map((id, i) => (
            <label key={id} className="choice">
              <input
                type="radio"
                name="topic"
                value={id}
                ref={i === 0 ? (el) => (fields.current.topic = el) : undefined}
                checked={values.topic === id}
                onChange={(e) => {
                  set('topic')(e);
                  setTouched((tch) => ({ ...tch, topic: true }));
                }}
              />
              <span>{f.topics[id]}</span>
            </label>
          ))}
        </div>
        {error('topic')}
      </fieldset>

      <div className="field">
        <label htmlFor="cf-message">{f.messageLabel}</label>
        <textarea
          id="cf-message"
          ref={(el) => (fields.current.message = el)}
          name="message"
          rows={5}
          value={values.message}
          onChange={set('message')}
          onBlur={blur('message')}
          aria-invalid={!!show('message')}
          aria-describedby={describedBy('message', 'message-hint')}
          required
        />
        <p id="message-hint" className="field__hint">
          {messageHint || f.messageHint}
        </p>
        {error('message')}
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots tend to fill it in. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
      </div>

      <p className="form__summary" role="alert">
        {summary}
      </p>

      {status === 'error' && (
        <p className="form__error" tabIndex={-1} ref={resultRef}>
          {fill(f.failure, { link: <a href={mailto}>{f.failureLink}</a> })}
        </p>
      )}

      <div className="form__foot">
        <button type="submit" className="button button--primary" disabled={status === 'sending'}>
          {status === 'sending' ? f.sending : f.submit}
        </button>
        <p className="form__fine">{f.fine}</p>
      </div>
    </form>
  );
};

export default LeadForm;
