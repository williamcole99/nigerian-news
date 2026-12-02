import type { ReactNode } from "react";
import { ARTICLES } from "@/content/articles";
import type { Article } from "@/types/article";

export function getAllArticles() {
  return ARTICLES;
}

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}

// The main article: the one marked featured, or else the first in the list.
export function getFeaturedArticle() {
  return ARTICLES.find((a) => a.featured) ?? ARTICLES[0];
}

export function getOtherArticles(exclude?: string) {
  return ARTICLES.filter((a) => a.slug !== exclude);
}

export function articlePath(slug: string) {
  return `/articles/${slug}`;
}

// Name used for analytics click tracking, e.g. "article_small_kindnesses".
export function articleTrackingName(slug: string) {
  return `article_${slug.replace(/-/g, "_")}`;
}

function countWords(node: ReactNode): number {
  if (typeof node === "string") return node.split(/\s+/).filter(Boolean).length;
  if (Array.isArray(node)) return node.reduce((n: number, c) => n + countWords(c), 0);
  return 0;
}

const WORDS_PER_MINUTE = 220;

export function readTime(article: Article) {
  if (article.readTime) return article.readTime;
  const words = article.body.reduce((n, b) => n + (b.type === "figure" ? 0 : countWords(b.text)), 0);
  return `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`;
}
