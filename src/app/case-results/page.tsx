import type { Metadata } from "next";
import Link from "next/link";
import { TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { PracticeIcon } from "@/components/ui/PracticeIcon";
import { caseResults } from "@/data/caseResults";
import { getPracticeAreaBySlug } from "@/data/practiceAreas";

export const metadata: Metadata = {
  title: "Case Results",
  description:
    "Selected case results from Emirates Elite Advocacy and Legal Consultants across corporate, disputes, real estate, arbitration, and regulatory matters in the UAE.",
};

export default function CaseResultsPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Results"
        title="A Track Record Built on Outcomes"
        description="A selection of matters we've resolved for clients across the UAE. Details are anonymised or generalised to preserve client confidentiality."
      />

      <section className="bg-white py-24 dark:bg-navy-950">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {caseResults.map((result, i) => {
              const area = getPracticeAreaBySlug(result.practiceAreaSlug);
              return (
                <Reveal key={result.id} delay={(i % 4) * 0.06}>
                  <div className="flex h-full flex-col rounded-2xl border border-navy-950/8 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-navy-900">
                    <div className="flex items-center justify-between">
                      {area && (
                        <Link
                          href={`/practice-areas/${area.slug}`}
                          className="flex items-center gap-2 rounded-full bg-navy-950/5 px-3 py-1.5 text-xs font-semibold text-navy-800 hover:bg-navy-950/10 dark:bg-white/10 dark:text-white/75"
                        >
                          <PracticeIcon name={area.icon} className="h-3.5 w-3.5" />
                          {area.name}
                        </Link>
                      )}
                      {result.value && (
                        <span className="flex items-center gap-1 text-xs font-semibold text-gold-600 dark:text-gold-400">
                          <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.75} />
                          {result.value}
                        </span>
                      )}
                    </div>
                    <h2 className="mt-4 font-serif-luxury text-lg font-semibold text-navy-950 dark:text-white">
                      {result.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-700/70 dark:text-white/60">
                      {result.summary}
                    </p>
                    <div className="mt-4 rounded-xl bg-sand-50 px-4 py-3 text-sm font-medium text-navy-900 dark:bg-navy-950/40 dark:text-white/80">
                      Outcome: {result.outcome}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <p className="mt-10 text-center text-xs text-navy-500 dark:text-white/40">
            Past results do not guarantee similar outcomes in future matters. Each case is determined on its own facts.
          </p>
        </Container>
      </section>
    </>
  );
}
