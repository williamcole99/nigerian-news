import type { Metadata } from "next";
import ArticleCard from "@/components/articles/ArticleCard";
import ArticleList from "@/components/articles/ArticleList";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import { SITE } from "@/config/site";
import { getFeaturedArticle, getOtherArticles } from "@/lib/articles";
import s from "./articles.module.css";

const TITLE = "Articles";
const DESCRIPTION = "Stories of peace, love, unity and culture from across Nigeria.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/articles" },
  openGraph: { type: "website", url: "/articles", siteName: SITE.name, title: TITLE, description: DESCRIPTION },
};

// The main article first, then every other article.
export default function ArticlesPage() {
  const main = getFeaturedArticle();
  const others = main ? getOtherArticles(main.slug) : [];

  return (
    <>
      <PageHeader title={TITLE} dek={DESCRIPTION} size="wide" className={s.head} />

      <Container size="wide" className={s.page}>
        {main && <ArticleCard article={main} main />}

        {others.length > 0 && (
          <section className={s.more} aria-labelledby="more-articles">
            <SectionHeading title="More articles" id="more-articles" />
            <ArticleList articles={others} />
          </section>
        )}
      </Container>
    </>
  );
}
