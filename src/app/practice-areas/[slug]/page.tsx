import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PracticeIcon } from "@/components/ui/PracticeIcon";
import { LawyerCard } from "@/components/ui/LawyerCard";
import { practiceAreas, getPracticeAreaBySlug } from "@/data/practiceAreas";
import { lawyers } from "@/data/lawyers";

export function generateStaticParams() {
  return practiceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);
  if (!area) return {};

  return {
    title: area.name,
    description: area.shortDescription,
  };
}

export default async function PracticeAreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);
  if (!area) notFound();

  const relatedAreas = area.relatedSlugs
    .map((s) => getPracticeAreaBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const teamMembers = lawyers.filter((l) => l.practiceAreaSlugs.includes(area.slug));

  return (
    <>
      <PageHero
        eyebrow="Practice Area"
        title={area.name}
        description={area.shortDescription}
      />

      <section className="bg-white py-20 dark:bg-navy-950">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Reveal>
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy-950 text-gold-400 dark:bg-white/10">
                <PracticeIcon name={area.icon} className="h-6 w-6" />
              </div>
              <h2 className="mt-6 font-serif-luxury text-2xl font-semibold text-navy-950 dark:text-white">
                Overview
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-navy-700/80 dark:text-white/70">
                {area.overview.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-12 font-serif-luxury text-2xl font-semibold text-navy-950 dark:text-white">
                How We Help
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {area.services.map((service) => (
                  <div
                    key={service}
                    className="flex items-start gap-3 rounded-xl border border-navy-950/8 bg-sand-50 p-4 text-sm text-navy-800 dark:border-white/10 dark:bg-navy-900 dark:text-white/80"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600 dark:text-gold-400" strokeWidth={1.75} />
                    {service}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <h2 className="mt-12 font-serif-luxury text-2xl font-semibold text-navy-950 dark:text-white">
                Our Approach
              </h2>
              <div className="mt-5 space-y-4">
                {area.approach.map((step, i) => (
                  <div key={step} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-950 text-xs font-semibold text-gold-400 dark:bg-white/10">
                      {i + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-navy-700/80 dark:text-white/70">{step}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <h2 className="mt-12 font-serif-luxury text-2xl font-semibold text-navy-950 dark:text-white">
                Frequently Asked Questions
              </h2>
              <div className="mt-5 space-y-4">
                {area.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-navy-950/8 p-5 dark:border-white/10"
                  >
                    <p className="font-semibold text-navy-950 dark:text-white">{faq.question}</p>
                    <p className="mt-2 text-sm leading-relaxed text-navy-700/70 dark:text-white/60">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="space-y-8">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-gold-500/30 bg-navy-950 p-7 text-center">
                <h3 className="font-serif-luxury text-lg font-semibold text-white">
                  Discuss Your {area.name} Matter
                </h3>
                <p className="mt-2 text-sm text-white/65">
                  Book a confidential consultation with a partner in this practice area.
                </p>
                <Button href="/book-consultation" className="mt-5 w-full group">
                  Book a Consultation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </Reveal>

            {teamMembers.length > 0 && (
              <Reveal delay={0.15}>
                <h3 className="font-serif-luxury text-lg font-semibold text-navy-950 dark:text-white">
                  Team
                </h3>
                <div className="mt-4 space-y-4">
                  {teamMembers.map((lawyer) => (
                    <LawyerCard key={lawyer.slug} lawyer={lawyer} />
                  ))}
                </div>
              </Reveal>
            )}

            {relatedAreas.length > 0 && (
              <Reveal delay={0.2}>
                <h3 className="font-serif-luxury text-lg font-semibold text-navy-950 dark:text-white">
                  Related Practice Areas
                </h3>
                <div className="mt-4 space-y-2">
                  {relatedAreas.map((related) => (
                    <Link
                      key={related.slug}
                      href={`/practice-areas/${related.slug}`}
                      className="flex items-center justify-between rounded-xl border border-navy-950/8 px-4 py-3 text-sm font-medium text-navy-800 hover:border-gold-500 hover:text-gold-600 dark:border-white/10 dark:text-white/80 dark:hover:text-gold-400"
                    >
                      {related.name}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </Link>
                  ))}
                </div>
              </Reveal>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
