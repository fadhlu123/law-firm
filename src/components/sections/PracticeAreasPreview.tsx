import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PracticeIcon } from "@/components/ui/PracticeIcon";
import { Button } from "@/components/ui/Button";
import { practiceAreas } from "@/data/practiceAreas";

const featured = practiceAreas.slice(0, 8);

export function PracticeAreasPreview() {
  return (
    <section className="bg-sand-50 py-24 dark:bg-navy-900">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="What We Do"
            title="Practice Areas Built Around Your Objectives"
            description="Twenty specialised practice areas, coordinated under a single point of contact for every matter."
          />
          <Reveal delay={0.1} className="hidden sm:block">
            <Button href="/practice-areas" variant="ghost">
              View all 20 areas
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((area, i) => (
            <Reveal key={area.slug} delay={i * 0.05}>
              <Link
                href={`/practice-areas/${area.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-navy-950/8 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-luxury)] dark:border-white/10 dark:bg-navy-950/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-950 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-navy-950 dark:bg-white/10">
                  <PracticeIcon name={area.icon} />
                </div>
                <h3 className="mt-5 font-serif-luxury text-lg font-semibold text-navy-950 dark:text-white">
                  {area.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-700/70 dark:text-white/60">
                  {area.shortDescription}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-600 dark:text-gold-400">
                  Learn more
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 sm:hidden">
          <Button href="/practice-areas" variant="ghost" className="w-full">
            View all 20 areas
          </Button>
        </div>
      </Container>
    </section>
  );
}
