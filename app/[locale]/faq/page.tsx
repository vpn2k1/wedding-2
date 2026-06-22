import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { copy, faqs, isLocale, pageMetadata } from "@/app/lib/content";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "faq");
}

export default async function FaqPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam;

  return (
    <main id="main-content">
      <section className="page-hero">
        <p className="section-kicker">FAQ</p>
        <h1>{copy[locale].pages.faq.headline}</h1>
      </section>
      <section className="section-pad faq-list">
        {faqs.map((item) => (
          <details key={item.q[locale]}>
            <summary>{item.q[locale]}</summary>
            <p>{item.a[locale]}</p>
          </details>
        ))}
      </section>
    </main>
  );
}
