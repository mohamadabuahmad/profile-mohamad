import React from 'react';
import { render, screen, within, fireEvent, waitFor } from '@testing-library/react';
import emailjs from 'emailjs-com';
import ReactGA from 'react-ga4';
import LeadForm, { validate, buildEmail, SERVICE_TOPIC_IDS } from './LeadForm';
import { SiteProvider } from '../app/SiteContext';
import CONTENT from '../content';

jest.mock('emailjs-com', () => ({ __esModule: true, default: { send: jest.fn() } }));

const renderForm = (locale = 'en') =>
  render(
    <SiteProvider value={{ locale, t: CONTENT[locale] }}>
      <h2 id="form-title">{CONTENT[locale].contact.formTitle}</h2>
      <LeadForm headingId="form-title" />
    </SiteProvider>
  );

const form = (locale = 'en') => screen.getByRole('form', { name: CONTENT[locale].contact.formTitle });
const type = (el, value) => fireEvent.change(el, { target: { value } });

const fillValid = (locale = 'en') => {
  const t = CONTENT[locale].form;
  const f = within(form(locale));
  type(f.getByLabelText(t.name), 'Dana Levi');
  type(f.getByLabelText(t.email), 'dana@example.com');
  fireEvent.click(f.getByLabelText(t.topics.role));
  type(f.getByLabelText(t.messageLabel), 'We are hiring a backend engineer for our data team.');
};

beforeEach(() => {
  emailjs.send.mockReset();
  ReactGA.event.mockClear();
});

test('every field has a label', () => {
  renderForm();
  const t = CONTENT.en.form;
  const f = within(form());
  [t.name, t.email, t.messageLabel, t.topics.role, t.topics.project, t.topics.other].forEach((label) =>
    expect(f.getByLabelText(label)).toBeInTheDocument()
  );
  expect(f.getByLabelText(new RegExp(t.company))).toBeInTheDocument();
  expect(f.queryByLabelText(/phone/i)).not.toBeInTheDocument();
});

test('blocks an empty submission and focuses the first field', () => {
  renderForm();
  fireEvent.click(screen.getByRole('button', { name: CONTENT.en.form.submit }));
  expect(emailjs.send).not.toHaveBeenCalled();
  expect(within(form()).getByLabelText(CONTENT.en.form.name)).toHaveFocus();
  expect(within(form()).getByLabelText(CONTENT.en.form.email)).toHaveAttribute('aria-invalid', 'true');
});

test.each([
  ['en', 'Please check 4 fields before sending.'],
  ['ar', 'يرجى مراجعة 4 حقول قبل الإرسال.'],
  ['he', 'יש לבדוק 4 שדות לפני השליחה.'],
])('%s uses its own plural form in the error summary', (locale, message) => {
  renderForm(locale);
  fireEvent.click(screen.getByRole('button', { name: CONTENT[locale].form.submit }));
  expect(screen.getByRole('alert')).toHaveTextContent(message);
});

test('sends the message through EmailJS and confirms', async () => {
  emailjs.send.mockResolvedValue({ status: 200 });
  renderForm();
  fillValid();
  fireEvent.click(screen.getByRole('button', { name: CONTENT.en.form.submit }));
  expect(screen.getByRole('button', { name: /sending/i })).toBeDisabled();
  expect(await screen.findByRole('heading', { name: /thanks, dana/i })).toBeInTheDocument();
  const [, , params] = emailjs.send.mock.calls[0];
  expect(params).toMatchObject({ name: 'Dana Levi', email: 'dana@example.com', service: 'A role', language: 'English', phone: '' });
  expect(ReactGA.event).toHaveBeenCalledWith(expect.objectContaining({ action: 'form_success' }));
});

test('an Arabic visitor still produces an English email, with the language noted', async () => {
  emailjs.send.mockResolvedValue({ status: 200 });
  renderForm('ar');
  fillValid('ar');
  fireEvent.click(screen.getByRole('button', { name: CONTENT.ar.form.submit }));
  expect(await screen.findByRole('heading', { name: /وصلتني رسالتك/ })).toBeInTheDocument();
  const [, , params] = emailjs.send.mock.calls[0];
  expect(params.service).toBe('A role');
  expect(params.language).toBe('العربية');
  expect(params.message).toContain('mohamaddev.com/ar');
});

test('keeps what was typed and offers email when sending fails', async () => {
  emailjs.send.mockRejectedValue({ status: 500 });
  renderForm();
  fillValid();
  fireEvent.click(screen.getByRole('button', { name: CONTENT.en.form.submit }));
  expect(await screen.findByText(/couldn't be sent/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: CONTENT.en.form.failureLink })).toHaveAttribute('href', expect.stringContaining('mailto:'));
  expect(within(form()).getByLabelText(CONTENT.en.form.name)).toHaveValue('Dana Levi');
  await waitFor(() => expect(screen.getByRole('button', { name: CONTENT.en.form.submit })).toBeEnabled());
});

test('silently drops submissions that fill the honeypot', async () => {
  renderForm();
  fillValid();
  type(screen.getByLabelText('Website'), 'http://spam.example');
  fireEvent.click(screen.getByRole('button', { name: CONTENT.en.form.submit }));
  expect(await screen.findByRole('heading', { name: /your message is in/i })).toBeInTheDocument();
  expect(emailjs.send).not.toHaveBeenCalled();
});

test('validate() and buildEmail()', () => {
  const base = { name: 'Al', company: '', email: 'a@b.co', topic: 'other', message: 'Quick question.', website: '' };
  expect(validate(base)).toEqual({});
  expect(validate({ ...base, email: 'nope' })).toHaveProperty('email');
  expect(validate({ ...base, topic: '' })).toHaveProperty('topic');
  expect(validate({ ...base, message: 'hi' })).toHaveProperty('message');
  const mail = buildEmail({ ...base, topic: 'project', company: 'Acme' }, 'he');
  expect(mail.service).toBe('A project');
  expect(mail.company).toBe('Acme');
  expect(mail.language).toBe('עברית');
  expect(mail.budget).toBe('');
  expect(mail.message).toContain('mohamaddev.com/he');
  expect(validate({ ...base, topic: 'analysis' })).toHaveProperty('topic');
  expect(validate({ ...base, topic: 'analysis' }, SERVICE_TOPIC_IDS)).toEqual({});
  const ai = buildEmail({ ...base, topic: 'build' }, 'ar', 'services');
  expect(ai.service).toBe('AI: build a specific tool');
  expect(ai.message).toContain('mohamaddev.com/ar/services');
});
