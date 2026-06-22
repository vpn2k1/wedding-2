import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { copy, getService, isLocale, localizedPath, services } from "@/app/lib/content";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return services.flatMap((service) => [
    { locale: "en", slug: service.slug },
    { locale: "vi", slug: service.slug },
  ]);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.seo.title[locale],
    description: service.seo.description[locale],
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <main id="main-content">
      <section className="detail-hero">
        <Image alt={service.image.alt} fill priority sizes="100vw" src={service.image.src} />
        <div>
          <p className="section-kicker">{service.category}</p>
          <h1>{service.title[locale]}</h1>
          <p>{service.description[locale]}</p>
        </div>
      </section>
      <section className="section-pad two-column">
        <div>
          <p className="section-kicker">{locale === "en" ? "Benefits" : "Lợi Ích"}</p>
          <ul className="styled-list">
            {service.benefits[locale].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="section-kicker">{locale === "en" ? "Process" : "Quy Trình"}</p>
          <ol className="number-list">
            {service.process[locale].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section-pad centered-cta">
        <h2>{copy[locale].pages.home.finalCta}</h2>
        <Link className="button button-primary" href={localizedPath(locale, "/contact")}>
          {copy[locale].cta}
        </Link>
      </section>
    </main>
  );
}
