import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { copy, isLocale, localizedPath, pageMetadata, services } from "@/app/lib/content";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "services");
}

export default async function ServicesPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam;

  return (
    <main id="main-content">
      <section className="page-hero">
        <p className="section-kicker">Services</p>
        <h1>{copy[locale].pages.services.headline}</h1>
      </section>
      <section className="section-pad feature-grid">
        {services.map((service) => (
          <article className="feature-card service-feature" key={service.slug}>
            <div className="feature-image">
              <Image alt={service.image.alt} fill sizes="(max-width: 768px) 100vw, 33vw" src={service.image.src} />
            </div>
            <p>{service.category}</p>
            <h2>{service.title[locale]}</h2>
            <span>{service.description[locale]}</span>
            <Link href={localizedPath(locale, `/services/${service.slug}`)}>
              {locale === "en" ? "View details" : "Xem chi tiết"}
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
