import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { copy, isLocale, pageMetadata, pressMentions, testimonials } from "@/app/lib/content";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "press");
}

export default async function PressPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam;

  return (
    <main id="main-content">
      <section className="page-hero">
        <p className="section-kicker">Press & Praise</p>
        <h1>{copy[locale].pages.press.headline}</h1>
      </section>
      <section className="section-pad press-grid">
        {pressMentions.map((mention) => (
          <article className="press-card" key={mention.outlet}>
            <p>{mention.year}</p>
            <h2>{mention.outlet}</h2>
            <span>{mention.title[locale]}</span>
          </article>
        ))}
      </section>
      <section className="section-pad praise-grid">
        {testimonials.map((item) => (
          <article className="praise-card" key={item.name}>
            <Image alt={item.image.alt} height={120} width={120} src={item.image.src} />
            <blockquote>{item.quote[locale]}</blockquote>
            <p>{item.name}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
