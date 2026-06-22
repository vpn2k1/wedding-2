import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { copy, getWork, isLocale, localizedPath, portfolioWorks } from "@/app/lib/content";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return portfolioWorks.flatMap((work) => [
    { locale: "en", slug: work.slug },
    { locale: "vi", slug: work.slug },
  ]);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const work = getWork(slug);
  if (!work) return {};
  return {
    title: work.seo.title[locale],
    description: work.seo.description[locale],
    openGraph: {
      images: [{ url: work.hero.src }],
    },
  };
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam;
  const work = getWork(slug);
  if (!work) notFound();

  return (
    <main id="main-content">
      <section className="detail-hero">
        <Image alt={work.hero.alt} fill priority sizes="100vw" src={work.hero.src} />
        <div>
          <p className="section-kicker">{work.type}</p>
          <h1>{work.title[locale]}</h1>
          <p>
            {work.couple} | {work.location}
          </p>
        </div>
      </section>
      <section className="section-pad two-column">
        <div className="prose-block">
          <h2>{locale === "en" ? "Story" : "Câu Chuyện"}</h2>
          <p>{work.story[locale]}</p>
        </div>
        <div className="prose-block">
          <h2>Concept</h2>
          <p>{work.concept[locale]}</p>
          <h2>Vendor Info</h2>
          <p>{work.vendorInfo[locale]}</p>
        </div>
      </section>
      <section className="section-pad gallery-grid" aria-label="Project gallery">
        {work.gallery.map((image) => (
          <div className="gallery-item" key={image.src}>
            <Image alt={image.alt} fill sizes="(max-width: 768px) 100vw, 33vw" src={image.src} />
          </div>
        ))}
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
