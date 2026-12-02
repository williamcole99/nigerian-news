import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/articles/ArticleBody";
import ArticleHeader from "@/components/articles/ArticleHeader";
import ShareLinks from "@/components/articles/ShareLinks";
import { SITE } from "@/config/site";
import { articlePath, getAllArticles, getArticle } from "@/lib/articles";
import s from "./article.module.css";

type Props = { params: Promise<{ slug: string }> };

// Every article is built ahead of time; unknown slugs get the 404 page.
export const dynamicParams = false;

// atiku has its own full page, so it is not built from this dynamic route.
export function generateStaticParams() {
  return getAllArticles()
    .filter((a) => a.slug !== "atiku")
    .map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const path = articlePath(a.slug);
  const images = a.hero ? [{ url: a.hero.src, width: a.hero.width, height: a.hero.height, alt: a.hero.alt }] : undefined;
  return {
    title: a.title,
    description: a.dek,
    alternates: { canonical: path },
    openGraph: { type: "article", url: path, siteName: SITE.name, title: a.title, description: a.dek, images, authors: [a.author.name] },
    twitter: { card: a.hero ? "summary_large_image" : "summary", title: a.title, description: a.dek, images: a.hero ? [a.hero.src] : undefined },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <article className={s.article}>
      <ArticleHeader article={article} />
      <ArticleBody blocks={article.body}>
        <ShareLinks title={article.title} path={articlePath(article.slug)} />
      </ArticleBody>
    </article>
  );
}
