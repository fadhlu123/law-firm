import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { PracticeIcon } from "@/components/ui/PracticeIcon";
import { practiceAreas } from "@/data/practiceAreas";

export const metadata: Metadata = {
  title: "Practice Areas",
  description:
    "Explore all 20 practice areas at Emirates Elite Advocacy and Legal Consultants, from Corporate Law and Arbitration to UAE Golden Visa services and Compliance & Regulatory advisory.",
};

export default function PracticeAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Practice Areas"
        title="Twenty Practice Areas, One Point of Contact"
        description="Whatever the matter — corporate, contentious, regulatory, or personal — our practice groups coordinate under a single partner so advice stays consistent across every angle of your case."
      />

      <section className="bg-white py-24 dark:bg-navy-950">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map((area, i) => (
              <Reveal key={area.slug} delay={(i % 6) * 0.05}>
                <Link
                  href={`/practice-areas/${area.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-navy-950/8 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-luxury)] dark:border-white/10 dark:bg-navy-900"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-950 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-navy-950 dark:bg-white/10">
                    <PracticeIcon name={area.icon} />
                  </div>
                  <h2 className="mt-5 font-serif-luxury text-lg font-semibold text-navy-950 dark:text-white">
                    {area.name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-700/70 dark:text-white/60">
                    {area.shortDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-600 dark:text-gold-400">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
