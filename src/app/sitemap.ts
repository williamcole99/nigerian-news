import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { articlePath, getAllArticles } from "@/lib/articles";

// Served at /sitemap.xml: the home page, the legal pages and every article.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "daily", priority: 1 },
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.3 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.4 },
    ...getAllArticles().map((a) => ({ url: absoluteUrl(articlePath(a.slug)), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
