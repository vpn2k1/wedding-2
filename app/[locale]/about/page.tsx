import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { copy, heroImage, isLocale, pageMetadata } from "@/app/lib/content";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "about");
}

export default async function AboutPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam;
  const page = copy[locale].pages.about;

  return (
    <main id="main-content">
      <section className="page-hero">
        <p className="section-kicker">About</p>
        <h1>{page.headline}</h1>
      </section>
      <section className="section-pad two-column">
        <div className="portrait-frame">
          <Image alt={heroImage.alt} fill sizes="(max-width: 768px) 100vw, 40vw" src={heroImage.src} />
        </div>
        <div className="prose-block">
          <h2>{locale === "en" ? "Brand Story" : "Câu Chuyện Thương Hiệu"}</h2>
          <p>{page.story}</p>
          <h2>{locale === "en" ? "Mission" : "Sứ Mệnh"}</h2>
          <p>{page.mission}</p>
          <h2>{locale === "en" ? "Working Style" : "Phong Cách Làm Việc"}</h2>
          <p>{page.style}</p>
        </div>
      </section>
      <section className="section-pad champagne-band">
        <div className="section-heading">
          <p className="section-kicker">{locale === "en" ? "Values" : "Giá Trị"}</p>
          <h2>{locale === "en" ? "The house rules." : "Những nguyên tắc cốt lõi."}</h2>
        </div>
        <div className="value-grid">
          {page.values.map((value, index) => (
            <article key={value}>
              <span>0{index + 1}</span>
              <h3>{value}</h3>
            </article>
          ))}
        </div>
      </section>
      <section className="section-pad">
        <div className="timeline">
          {["2018", "2021", "2024", "2026"].map((year, index) => (
            <article key={year}>
              <span>{year}</span>
              <p>
                {locale === "en"
                  ? ["Studio founded", "First destination wedding", "Paris creative desk opened", "62 events across 9 countries"][index]
                  : ["Thành lập studio", "Destination wedding đầu tiên", "Mở creative desk tại Paris", "62 sự kiện tại 9 quốc gia"][index]}
              </p>
            </article>
          ))}
        </div>
        <p className="office-note">{page.office}</p>
      </section>
    </main>
  );
}
