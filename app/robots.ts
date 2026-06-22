import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/en/admin", "/vi/admin", "/api/"],
    },
    sitemap: "https://elegance-events.example/sitemap.xml",
  };
}
