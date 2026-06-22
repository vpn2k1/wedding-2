import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContactForm } from "@/app/components/contact-form";
import { copy, isLocale, pageMetadata } from "@/app/lib/content";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "contact");
}

export default async function ContactPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam;
  const content = copy[locale];

  return (
    <main id="main-content">
      <section className="page-hero">
        <p className="section-kicker">Contact</p>
        <h1>{content.pages.contact.headline}</h1>
      </section>
      <section className="section-pad contact-layout">
        <div className="contact-details">
          <p className="section-kicker">{content.contact.company}</p>
          <h2>{content.cta}</h2>
          <a href={`mailto:${content.contact.email}`}>{content.contact.email}</a>
          <a href={`tel:${content.contact.phone.replaceAll(" ", "")}`}>{content.contact.phone}</a>
          <p>{content.contact.address}</p>
          <p>{content.contact.social}</p>
          <div className="map-placeholder" role="img" aria-label={content.contact.map}>
            {content.contact.map}
          </div>
        </div>
        <ContactForm locale={locale} />
      </section>
    </main>
  );
}
