import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { LawyerCard } from "@/components/ui/LawyerCard";
import { lawyers } from "@/data/lawyers";

export const metadata: Metadata = {
  title: "Lawyers & Attorneys",
  description:
    "Meet the partners, senior associates, and consultants of Emirates Elite Advocacy and Legal Consultants, a full-service Dubai law firm.",
};

export default function LawyersPage() {
  return (
    <>
      <PageHero
        eyebrow="Our People"
        title="Lawyers & Attorneys"
        description="Every matter is led personally by a named partner. Meet the team behind our Corporate, Disputes, Family, and Regulatory practices."
      />

      <section className="bg-white py-24 dark:bg-navy-950">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {lawyers.map((lawyer, i) => (
              <Reveal key={lawyer.slug} delay={(i % 4) * 0.08}>
                <LawyerCard lawyer={lawyer} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
