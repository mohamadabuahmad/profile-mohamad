import React from "react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import LanguageSwitcher from "../components/LanguageSwitcher";
import ThemeToggle from "../components/ThemeToggle";
import LeadForm, { SERVICE_TOPIC_IDS } from "../components/LeadForm";
import Footer from "../components/Footer";
import Icon from "../components/Icon";
import { useSite } from "../app/SiteContext";
import { trackEvent } from "../analytics";
import { SITE, servicesPath } from "../i18n/locales";
import { getCv } from "../data/cv";

// The services landing page: custom AI for companies. It is reached by its own
// link (/services, /ar/services, /he/services); the portfolio does not link to it.

const Block = ({ id, title, lede, children }) => (
  <section id={id} className="svc-section" aria-labelledby={`${id}-title`}>
    <h2 id={`${id}-title`} className="svc-section__title">
      {title}
    </h2>
    {lede && <p className="svc-section__lede">{lede}</p>}
    {children}
  </section>
);

// A worked illustration of the kind of process the analysis looks for.
const Example = ({ ex }) => (
  <figure className="svc-example" aria-labelledby="svc-example-title">
    <p className="svc-example__label">{ex.label}</p>
    <p id="svc-example-title" className="svc-example__title">
      {ex.title}
    </p>
    <div className="svc-example__cols">
      {[ex.before, ex.after].map((col, i) => (
        <div
          key={col.title}
          className={`svc-example__col${i ? " svc-example__col--after" : ""}`}
        >
          <p className="svc-example__col-title">{col.title}</p>
          <ol>
            {col.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      ))}
    </div>
    <figcaption className="svc-example__note">{ex.note}</figcaption>
  </figure>
);

const Cards = ({ items }) => (
  <ul className="svc-list">
    {items.map((item) => (
      <li key={item.title} className="svc-list__item">
        <h3 className="svc-list__title">{item.title}</h3>
        <p className="svc-list__text">{item.text}</p>
      </li>
    ))}
  </ul>
);

const Pairs = ({ items }) => (
  <dl className="svc-principles">
    {items.map((item) => (
      <div key={item.title}>
        <dt>{item.title}</dt>
        <dd>{item.text}</dd>
      </div>
    ))}
  </dl>
);

const Steps = ({ steps, headings = "h3" }) => {
  const H = headings;
  return (
    <ol className="svc-steps">
      {steps.map((step, i) => (
        <li key={step.title} className="svc-step">
          <span className="svc-step__num" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <H className="svc-step__title">{step.title}</H>
          <p className="svc-step__text">{step.text}</p>
        </li>
      ))}
    </ol>
  );
};

const Page = () => {
  const { t, locale, home } = useSite();
  const s = t.services;
  const name = getCv(locale).name;

  return (
    <div className="svc" id="top">
      <header className="svc-bar">
        <Link className="svc-bar__name" to={home()}>
          <bdi>{name}</bdi>
        </Link>
        <div className="svc-bar__tools">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </header>

      <main id="main" tabIndex={-1} className="svc-main">
        <section className="svc-hero" aria-labelledby="svc-title">
          <div className="svc-hero__text">
            <p className="svc-eyebrow">{s.eyebrow}</p>
            <h1 id="svc-title" className="svc-hero__title">
              {s.title}
            </h1>
            <p className="svc-hero__lede">{s.lede}</p>
            <p className="svc-hero__actions">
              <a
                className="button button--primary"
                href="#contact"
                onClick={() => trackEvent("Services", "cta_click", "hero")}
              >
                {s.cta}
              </a>
              <a
                className="text-link"
                href={`mailto:${SITE.email}`}
                onClick={() => trackEvent("Services", "email_click", "hero")}
              >
                <Icon name="mail" />
                <bdi dir="ltr">{SITE.email}</bdi>
              </a>
            </p>
          </div>
          <Example ex={s.example} />
        </section>

        <Block id="benefits" title={s.benefits.title} lede={s.benefits.lede}>
          <Cards items={s.benefits.items} />
        </Block>

        <Block
          id="departments"
          title={s.departments.title}
          lede={s.departments.lede}
        >
          <Pairs items={s.departments.items} />
        </Block>

        <Block id="build" title={s.build.title} lede={s.build.lede}>
          <Cards items={s.build.items} />
        </Block>

        <Block id="rag" title={s.rag.title} lede={s.rag.lede}>
          <div className="svc-stack">
            <div className="svc-prose">
              {s.rag.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div>
              <h3 className="svc-sub">{s.rag.stepsTitle}</h3>
              <Steps steps={s.rag.steps} headings="h4" />
            </div>
            <div>
              <h3 className="svc-sub">{s.rag.benefitsTitle}</h3>
              <Pairs items={s.rag.benefits} />
            </div>
            <p className="svc-cta">
              <span>{s.rag.ctaText}</span>
              <a
                className="button button--primary"
                href="#contact"
                onClick={() => trackEvent("Services", "cta_click", "rag")}
              >
                {s.cta}
              </a>
            </p>
          </div>
        </Block>

        <Block id="process" title={s.process.title} lede={s.process.lede}>
          <Steps steps={s.process.steps} />
        </Block>

        <Block id="principles" title={s.principles.title}>
          <Pairs items={s.principles.items} />
        </Block>

        <Block id="who" title={s.who.title}>
          <div className="svc-who">
            {s.who.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>
              <Link
                className="text-link"
                to={home()}
                onClick={() =>
                  trackEvent("Services", "portfolio_click", locale)
                }
              >
                {s.who.link}
                <Icon name="arrowUpRight" className="flip" />
              </Link>
            </p>
          </div>
        </Block>

        <Block id="faq" title={s.faq.title}>
          <dl className="svc-faq">
            {s.faq.items.map((item) => (
              <div key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block id="contact" title={s.contact.title} lede={s.contact.lede}>
          <div className="panel">
            <h3 id="svc-form-title" className="panel__title">
              {s.contact.formTitle}
            </h3>
            <LeadForm
              headingId="svc-form-title"
              topics={SERVICE_TOPIC_IDS}
              source="services"
              messageHint={s.contact.messageHint}
            />
          </div>
        </Block>

        <Footer />
      </main>
    </div>
  );
};

const Services = ({ locale }) => (
  <PageShell locale={locale} meta="services" pathFor={servicesPath}>
    <Page />
  </PageShell>
);

export default Services;
