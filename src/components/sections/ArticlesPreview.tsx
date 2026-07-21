import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { articles } from "@/data/articles";

const featured = articles.slice(0, 3);

export function ArticlesPreview() {
  return (
    <section className="bg-white py-24 dark:bg-navy-950">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="News & Insights"
            title="Recent Articles From Our Team"
            description="Practical legal analysis on the UAE regulatory issues shaping our clients' decisions."
          />
          <Reveal delay={0.1} className="hidden sm:block">
            <Button href="/news-insights" variant="ghost">
              View all insights
            </Button>
          </Reveal>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((article, i) => (
            <Reveal key={article.slug} delay={i * 0.08}>
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
