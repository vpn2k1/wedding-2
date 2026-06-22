import type { MetadataRoute } from "next";

import { blogPosts, locales, portfolioWorks, services } from "@/app/lib/content";

const baseUrl = "https://elegance-events.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/about", "/services", "/portfolio", "/press", "/blog", "/contact", "/faq"];
  const entries = locales.flatMap((locale) => [
    ...staticPaths.map((path) => `${baseUrl}/${locale}${path}`),
    ...services.map((service) => `${baseUrl}/${locale}/services/${service.slug}`),
    ...portfolioWorks.map((work) => `${baseUrl}/${locale}/portfolio/${work.slug}`),
    ...blogPosts.map((post) => `${baseUrl}/${locale}/blog/${post.slug}`),
  ]);

  return entries.map((url) => ({
    url,
    lastModified: new Date("2026-06-22"),
    changeFrequency: "monthly",
    priority: url.endsWith("/en") || url.endsWith("/vi") ? 1 : 0.7,
  }));
}
