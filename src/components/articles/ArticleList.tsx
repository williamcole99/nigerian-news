import Link from "next/link";
import { articlePath, articleTrackingName, readTime } from "@/lib/articles";
import type { Article } from "@/types/article";
import s from "./ArticleList.module.css";

// Text-only list of articles: category, reading time, headline and summary. Two columns on wide screens.
export default function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <ul className={s.list}>
      {articles.map((a) => (
        <li key={a.slug}>
          <Link href={articlePath(a.slug)} className={s.item} data-ph-capture-attribute-name={articleTrackingName(a.slug)}>
            <span className={s.meta}>
              {a.category} <span className={s.time}>· {readTime(a)}</span>
            </span>
            <h3>{a.title}</h3>
            <p>{a.excerpt}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
