import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { blogPosts, getPost, isLocale, localizedPath } from "@/app/lib/content";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.flatMap((post) => [
    { locale: "en", slug: post.slug },
    { locale: "vi", slug: post.slug },
  ]);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.seo.title[locale],
    description: post.seo.description[locale],
    openGraph: {
      images: [{ url: post.image.src }],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam;
  const post = getPost(slug);
  if (!post) notFound();
  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <main id="main-content">
      <article>
        <section className="article-hero">
          <div>
            <p className="section-kicker">{post.category}</p>
            <h1>{post.title[locale]}</h1>
            <span>{new Intl.DateTimeFormat(locale === "en" ? "en-US" : "vi-VN").format(new Date(post.date))}</span>
          </div>
          <div className="article-image">
            <Image alt={post.image.alt} fill priority sizes="(max-width: 768px) 100vw, 50vw" src={post.image.src} />
          </div>
        </section>
        <section className="article-body">
          {post.body[locale].map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      </article>
      <section className="section-pad related-posts">
        <p className="section-kicker">{locale === "en" ? "Related posts" : "Bài viết liên quan"}</p>
        {related.map((item) => (
          <Link href={localizedPath(locale, `/blog/${item.slug}`)} key={item.slug}>
            {item.title[locale]}
          </Link>
        ))}
      </section>
    </main>
  );
}
