import Image from "next/image";
import Link from "next/link";
import { articlePath, articleTrackingName, readTime } from "@/lib/articles";
import type { Article } from "@/types/article";
import s from "./ArticleCard.module.css";

// An article as a card with its photo. main: the large lead card, photo beside the text on wider screens.
export default function ArticleCard({ article, main = false }: { article: Article; main?: boolean }) {
  return (
    <Link
      href={articlePath(article.slug)}
      className={`${s.card} ${main ? s.main : ""} ${article.hero ? "" : s.noImage}`}
      data-ph-capture-attribute-name={articleTrackingName(article.slug)}
    >
      {article.hero && (
        <Image
          src={article.hero.src}
          alt={article.hero.alt}
          width={article.hero.width}
          height={article.hero.height}
          sizes={main ? "(min-width: 1040px) 590px, (min-width: 720px) 58vw, 100vw" : "(min-width: 900px) 340px, (min-width: 720px) 50vw, 100vw"}
        />
      )}
      <div className={s.txt}>
        <span className={s.meta}>{article.category}</span>
        <h3>{article.title}</h3>
        <p>{article.excerpt}</p>
        <p className={s.byline}>
          By {article.author.name} · {readTime(article)}
        </p>
      </div>
    </Link>
  );
}
