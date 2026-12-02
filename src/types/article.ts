import type { ReactNode } from "react";

export type ArticleImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

// The body of an article, top to bottom.
export type ArticleBlock =
  | { type: "p"; text: ReactNode }
  | { type: "h2"; text: string }
  | { type: "figure"; image: ArticleImage }
  // A set-apart quotation or proverb, with an optional source line.
  | { type: "quote"; text: string; cite?: string }
  // The closing line, set slightly bolder.
  | { type: "end"; text: ReactNode };

export type ArticleCategory = "Peace" | "Love" | "Unity" | "Culture" | "Reportage";

export type Article = {
  slug: string;
  title: string;
  // Standfirst under the headline, also used for search and share previews.
  dek: string;
  // Short summary for article cards and lists.
  excerpt: string;
  category: ArticleCategory;
  author: { name: string; initials: string };
  // Worked out from the length of the body when left out.
  readTime?: string;
  // Articles without a photo get a text-only header.
  hero?: ArticleImage;
  // The main article on the home page and the Articles page.
  featured?: boolean;
  body: ArticleBlock[];
};
