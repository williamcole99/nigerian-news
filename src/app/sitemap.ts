import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { articlePath, getAllArticles } from "@/lib/articles";

// Served at /sitemap.xml: the home page, the Articles page and every article.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "daily", priority: 1 },
    { url: absoluteUrl("/articles"), changeFrequency: "weekly", priority: 0.8 },
    ...getAllArticles().map((a) => ({ url: absoluteUrl(articlePath(a.slug)), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
