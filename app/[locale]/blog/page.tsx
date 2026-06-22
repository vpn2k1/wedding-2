import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogIndex } from "@/app/components/blog-index";
import { blogPosts, copy, isLocale, pageMetadata } from "@/app/lib/content";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "blog");
}

export default async function BlogPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam;

  return (
    <main id="main-content">
      <section className="page-hero">
        <p className="section-kicker">Blog</p>
        <h1>{copy[locale].pages.blog.headline}</h1>
      </section>
      <section className="section-pad">
        <BlogIndex locale={locale} posts={blogPosts} />
      </section>
    </main>
  );
}
