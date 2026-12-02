import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ArticleCard from "./ArticleCard";
import ArticleList from "./ArticleList";
import { getFeaturedArticle, getOtherArticles } from "@/lib/articles";
import s from "./ArticlesSection.module.css";

type Props = { id?: string; title?: string; limit?: number };

// Home page: the main article, the next few under it, and a button to the full Articles page.
export default function ArticlesSection({ id = "articles", title = "Articles", limit = 4 }: Props) {
  const main = getFeaturedArticle();
  if (!main) return null;
  const others = getOtherArticles(main.slug);

  return (
    <section className={s.articles} id={id}>
      <Container size="wide">
        <SectionHeading title={title} />
        <ArticleCard article={main} main />
        {others.length > 0 && (
          <>
            <ArticleList articles={others.slice(0, limit)} />
            <Button href="/articles" className={s.more} data-ph-capture-attribute-name="all_articles">
              See all {others.length + 1} articles
            </Button>
          </>
        )}
      </Container>
    </section>
  );
}
