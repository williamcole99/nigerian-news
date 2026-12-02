import Image from "next/image";
import Byline from "@/components/ui/Byline";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import { readTime } from "@/lib/articles";
import type { Article } from "@/types/article";
import s from "./ArticleHeader.module.css";

// The top of an article: the headline over a full-width photo, or a text-only header
// when the article has no photo. The byline follows either way.
export default function ArticleHeader({ article }: { article: Article }) {
  const byline = <Byline name={`By ${article.author.name}`} meta={readTime(article)} initials={article.author.initials} rule="bottom" />;

  if (!article.hero) {
    return (
      <PageHeader title={article.title} dek={article.dek} kicker={article.category} className={s.plain}>
        {byline}
      </PageHeader>
    );
  }

  return (
    <>
      <header className={s.hero}>
        <Image className={s.heroImg} src={article.hero.src} alt={article.hero.alt} fill sizes="100vw" preload />
        <div className={s.inner}>
          <h1>{article.title}</h1>
          <p className={s.stand}>{article.dek}</p>
        </div>
      </header>
      <Container>
        {article.hero.caption && <p className={s.caption}>{article.hero.caption}</p>}
        {byline}
      </Container>
    </>
  );
}
