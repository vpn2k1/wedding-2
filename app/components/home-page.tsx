import Link from "next/link";

import { type Locale, siteContent } from "../site-content";

type HomePageProps = {
  locale: Locale;
};

type PageContent = (typeof siteContent)[Locale];

type SectionProps = {
  content: PageContent;
  locale: Locale;
};

const photoCards = ["photo-capri", "photo-hue", "photo-paris"] as const;
const contactEmail = "hello@elegance-events.example";

export function HomePage({ locale }: HomePageProps) {
  const content = siteContent[locale];

  return (
    <main className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <SiteHeader content={content} locale={locale} />
      <HeroSection content={content} />
      <IntroSection content={content} />
      <ServicesSection content={content} />
      <PortfolioSection content={content} locale={locale} />
      <ProcessSection content={content} />
      <JournalSection content={content} locale={locale} />
      <FaqSection content={content} />
      <ContactSection content={content} />
    </main>
  );
}

function SiteHeader({ content, locale }: SectionProps) {
  return (
    <header className="site-header" aria-label="Primary navigation">
      <Link className="brand-mark" href={locale === "en" ? "/" : "/vn"}>
        <span aria-hidden="true">É</span>
        <span>Wedding</span>
      </Link>

      <nav className="nav-links" aria-label="Page sections">
        {content.nav.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="language-switcher" aria-label="Language switcher">
        <Link aria-current={locale === "en" ? "page" : undefined} href="/en">
          EN
        </Link>
        <Link aria-current={locale === "vn" ? "page" : undefined} href="/vn">
          VN
        </Link>
      </div>
    </header>
  );
}

function HeroSection({ content }: Pick<SectionProps, "content">) {
  return (
    <section className="hero-section" id="main-content">
      <div className="hero-copy reveal">
        <p className="eyebrow">{content.hero.eyebrow}</p>
        <h1>{content.hero.title}</h1>
        <p className="hero-lede">{content.hero.copy}</p>
        <div className="hero-actions" aria-label="Primary actions">
          <a className="button button-primary" href="#contact">
            {content.hero.primaryCta}
          </a>
          <a className="button button-secondary" href="#portfolio">
            {content.hero.secondaryCta}
          </a>
        </div>
      </div>

      <div className="hero-art reveal delay-1">
        <figure
          aria-label={content.hero.imageLabel}
          className="editorial-frame photo-hero"
          role="img"
        >
          <figcaption>
            <span>{content.hero.statValue}</span>
            {content.hero.statLabel}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function IntroSection({ content }: Pick<SectionProps, "content">) {
  return (
    <section className="intro-section section-pad" aria-labelledby="intro-title">
      <div className="section-kicker">{content.intro.label}</div>
      <div className="intro-grid">
        <h2 id="intro-title">{content.intro.title}</h2>
        <p>{content.intro.copy}</p>
      </div>
    </section>
  );
}

function ServicesSection({ content }: Pick<SectionProps, "content">) {
  return (
    <section
      className="section-pad services-section"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="section-heading">
        <p className="section-kicker">{content.services.label}</p>
        <h2 id="services-title">{content.services.title}</h2>
      </div>

      <div className="service-grid">
        {content.services.items.map((service, index) => (
          <article className="service-card reveal" key={service.title}>
            <span aria-hidden="true">0{index + 1}</span>
            <h3>{service.title}</h3>
            <p>{service.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function PortfolioSection({ content, locale }: SectionProps) {
  const demoNote =
    locale === "en"
      ? "Each demo case is static editorial content until connected to a CMS."
      : "Các case demo hiện là nội dung tĩnh cho đến khi kết nối CMS.";

  return (
    <section
      className="section-pad portfolio-section"
      id="portfolio"
      aria-labelledby="portfolio-title"
    >
      <div className="section-heading split-heading">
        <div>
          <p className="section-kicker">{content.portfolio.label}</p>
          <h2 id="portfolio-title">{content.portfolio.title}</h2>
        </div>
        <p>{demoNote}</p>
      </div>

      <div className="portfolio-grid">
        {content.portfolio.items.map((item, index) => (
          <article className="portfolio-card" key={item.place}>
            <div
              aria-label={`${item.type}: ${item.place}`}
              className={`portfolio-photo ${photoCards[index]}`}
              role="img"
            />
            <div>
              <p>{item.type}</p>
              <h3>{item.place}</h3>
              <span>{item.detail}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProcessSection({ content }: Pick<SectionProps, "content">) {
  return (
    <section className="process-band section-pad" aria-labelledby="process-title">
      <div>
        <p className="section-kicker">{content.process.label}</p>
        <h2 id="process-title">{content.process.title}</h2>
      </div>
      <ol className="process-list">
        {content.process.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  );
}

function JournalSection({ content, locale }: SectionProps) {
  const label = locale === "en" ? "Field note" : "Ghi chú";
  const cta = locale === "en" ? "Discuss this direction" : "Trao đổi hướng này";

  return (
    <section
      className="section-pad journal-section"
      id="journal"
      aria-labelledby="journal-title"
    >
      <div className="section-heading">
        <p className="section-kicker">{content.journal.label}</p>
        <h2 id="journal-title">{content.journal.title}</h2>
      </div>
      <div className="journal-list">
        {content.journal.posts.map((post) => (
          <article key={post}>
            <p>{label}</p>
            <h3>{post}</h3>
            <a href="#contact">{cta}</a>
          </article>
        ))}
      </div>
    </section>
  );
}

function FaqSection({ content }: Pick<SectionProps, "content">) {
  return (
    <section className="section-pad faq-section" id="faq" aria-labelledby="faq-title">
      <div className="section-heading">
        <p className="section-kicker">{content.faq.label}</p>
        <h2 id="faq-title">{content.faq.title}</h2>
      </div>
      <div className="faq-list">
        {content.faq.items.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function ContactSection({ content }: Pick<SectionProps, "content">) {
  return (
    <section
      className="contact-section section-pad"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-copy">
        <p className="section-kicker">{content.contact.label}</p>
        <h2 id="contact-title">{content.contact.title}</h2>
        <p>{content.contact.copy}</p>
        <a className="button button-primary" href={`mailto:${contactEmail}`}>
          {content.contact.cta}
        </a>
      </div>

      <form className="inquiry-form" aria-label={content.contact.title}>
        <label>
          {content.contact.name}
          <input name="name" placeholder="Wedding" type="text" />
        </label>
        <label>
          {content.contact.email}
          <input name="email" placeholder="hello@example.com" type="email" />
        </label>
        <label>
          {content.contact.date}
          <input name="date" type="date" />
        </label>
        <label>
          {content.contact.message}
          <textarea name="message" rows={5} />
        </label>
      </form>
    </section>
  );
}
