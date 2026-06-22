"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { type BlogPost, type Locale, copy, localizedPath } from "@/app/lib/content";

type BlogIndexProps = {
  locale: Locale;
  posts: BlogPost[];
};

export function BlogIndex({ locale, posts }: BlogIndexProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(posts.map((post) => post.category)))];
  const filtered = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const haystack = `${post.title[locale]} ${post.excerpt[locale]} ${post.category}`.toLowerCase();
      return matchesCategory && haystack.includes(query.toLowerCase());
    });
  }, [category, locale, posts, query]);

  return (
    <div className="blog-browser">
      <div className="blog-tools">
        <label>
          <span>{copy[locale].pages.blog.search}</span>
          <input value={query} type="search" onChange={(event) => setQuery(event.target.value)} />
        </label>
        <div className="filter-row" aria-label="Blog categories">
          {categories.map((item) => (
            <button
              aria-pressed={category === item}
              className={category === item ? "is-active" : ""}
              key={item}
              type="button"
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="blog-grid">
        {filtered.length ? (
          filtered.map((post) => (
            <article className="blog-card" key={post.slug}>
              <div className="blog-image">
                <Image alt={post.image.alt} fill sizes="(max-width: 768px) 100vw, 33vw" src={post.image.src} />
              </div>
              <p>{post.category}</p>
              <h2>{post.title[locale]}</h2>
              <span>{new Intl.DateTimeFormat(locale === "en" ? "en-US" : "vi-VN").format(new Date(post.date))}</span>
              <p>{post.excerpt[locale]}</p>
              <Link href={localizedPath(locale, `/blog/${post.slug}`)}>
                {locale === "en" ? "Read article" : "Đọc bài viết"}
              </Link>
            </article>
          ))
        ) : (
          <div className="empty-state" role="status">
            {locale === "en" ? "No articles match your search." : "Không có bài viết phù hợp."}
          </div>
        )}
      </div>
    </div>
  );
}
