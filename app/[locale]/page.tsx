import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  blogPosts,
  copy,
  heroImage,
  isLocale,
  localizedPath,
  pageMetadata,
  portfolioWorks,
  services,
  testimonials,
} from "@/app/lib/content";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "home");
}

export default async function HomePage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam;
  const content = copy[locale];

  return (
    <main id="main-content">
      <section className="hero-section">
        <Image
          alt={heroImage.alt}
          className="hero-media"
          fill
          priority
          sizes="100vw"
          src={heroImage.src}
        />
        <div className="hero-overlay" />
        <div className="hero-content reveal">
          <p className="section-kicker">{content.pages.home.eyebrow}</p>
          <h1>{content.pages.home.headline}</h1>
          <p>{content.pages.home.intro}</p>
          <div className="hero-actions">
            <Link className="button button-primary" href={localizedPath(locale, "/contact")}>
              {content.cta}
            </Link>
            <Link className="button button-secondary" href={localizedPath(locale, "/portfolio")}>
              {content.viewWorks}
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad intro-band">
        <p className="section-kicker">{content.studio}</p>
        <div className="two-column">
          <h2>{content.pages.home.aboutTitle}</h2>
          <p>{content.pages.home.about}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="section-heading">
          <p className="section-kicker">Services</p>
          <h2>{content.pages.home.servicesTitle}</h2>
        </div>
        <div className="feature-grid">
          {services.map((service) => (
            <article className="feature-card reveal" key={service.slug}>
              <div className="feature-image">
                <Image alt={service.image.alt} fill sizes="(max-width: 768px) 100vw, 33vw" src={service.image.src} />
              </div>
              <p>{service.category}</p>
              <h3>{service.title[locale]}</h3>
              <span>{service.summary[locale]}</span>
              <Link href={localizedPath(locale, `/services/${service.slug}`)}>
                {locale === "en" ? "Explore service" : "Xem dịch vụ"}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad champagne-band">
        <div className="section-heading">
          <p className="section-kicker">Portfolio</p>
          <h2>{content.pages.home.portfolioTitle}</h2>
        </div>
        <div className="editorial-grid">
          {portfolioWorks.map((work) => (
            <Link className="editorial-card" href={localizedPath(locale, `/portfolio/${work.slug}`)} key={work.slug}>
              <Image alt={work.hero.alt} fill sizes="(max-width: 768px) 100vw, 33vw" src={work.hero.src} />
              <span>{work.type}</span>
              <h3>{work.title[locale]}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-pad praise-section">
        <div className="section-heading">
          <p className="section-kicker">Praise</p>
          <h2>{content.pages.home.praiseTitle}</h2>
        </div>
        <div className="praise-grid">
          {testimonials.map((item) => (
            <article className="praise-card" key={item.name}>
              <Image alt={item.image.alt} height={120} width={120} src={item.image.src} />
              <blockquote>{item.quote[locale]}</blockquote>
              <p>{item.name}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="section-heading">
          <p className="section-kicker">Blog</p>
          <h2>{content.pages.home.blogTitle}</h2>
        </div>
        <div className="journal-list">
          {blogPosts.slice(0, 3).map((post) => (
            <article key={post.slug}>
              <p>{post.category}</p>
              <h3>{post.title[locale]}</h3>
              <Link href={localizedPath(locale, `/blog/${post.slug}`)}>
                {locale === "en" ? "Read note" : "Đọc ghi chú"}
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
