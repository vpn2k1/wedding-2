import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PortfolioExplorer } from "@/app/components/portfolio-explorer";
import { copy, isLocale, pageMetadata, portfolioWorks } from "@/app/lib/content";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "portfolio");
}

export default async function PortfolioPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam;

  return (
    <main id="main-content">
      <section className="page-hero">
        <p className="section-kicker">Portfolio</p>
        <h1>{copy[locale].pages.portfolio.headline}</h1>
      </section>
      <section className="section-pad">
        <PortfolioExplorer locale={locale} works={portfolioWorks} />
      </section>
    </main>
  );
}
