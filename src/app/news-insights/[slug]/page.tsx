import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, User } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { articles, getArticleBySlug } from "@/data/articles";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <section className="bg-navy-950 py-20 sm:py-24">
        <Container className="max-w-3xl">
          <Reveal>
            <span className="rounded-full bg-gold-500/15 px-3 py-1 text-xs font-semibold text-gold-300">
              {article.category}
            </span>
            <h1 className="mt-5 font-serif-luxury text-3xl font-semibold leading-tight text-white sm:text-4xl">
              {article.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-white/60">
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4" strokeWidth={1.75} />
                {article.author}
              </span>
              <span>
                {new Date(article.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" strokeWidth={1.75} />
                {article.readMinutes} min read
              </span>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-20 dark:bg-navy-950">
        <Container className="max-w-3xl">
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-navy-800 dark:text-white/75">
              {article.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-14 rounded-2xl bg-sand-50 p-8 text-center dark:bg-navy-900">
              <h2 className="font-serif-luxury text-xl font-semibold text-navy-950 dark:text-white">
                Have a question on this topic?
              </h2>
              <p className="mt-2 text-sm text-navy-700/70 dark:text-white/60">
                Book a confidential consultation with our team.
              </p>
              <Button href="/book-consultation" className="mt-5">
                Book a Consultation
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-sand-50 py-20 dark:bg-navy-900">
        <Container>
          <h2 className="font-serif-luxury text-2xl font-semibold text-navy-950 dark:text-white">
            More Insights
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
