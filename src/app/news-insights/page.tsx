import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { articles } from "@/data/articles";

export const metadata: Metadata = {
  title: "News & Insights",
  description:
    "Legal analysis and regulatory updates from the lawyers at Emirates Elite Advocacy and Legal Consultants, covering UAE corporate, tax, immigration, and disputes developments.",
};

export default function NewsInsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="News & Insights"
        title="Legal Analysis for the UAE"
        description="Practical commentary from our partners on the regulatory and legal developments shaping business and family decisions across the Emirates."
      />

      <section className="bg-white py-24 dark:bg-navy-950">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, i) => (
              <Reveal key={article.slug} delay={(i % 6) * 0.06}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
