import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about working with Emirates Elite Advocacy and Legal Consultants — fees, consultations, process, and scope of practice.",
};

const categories = Array.from(new Set(faqs.map((f) => f.category)));

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Common questions about engaging our firm. If you don't see your question here, our team is happy to answer it directly."
      />

      <section className="bg-white py-24 dark:bg-navy-950">
        <Container className="max-w-3xl">
          {categories.map((category, i) => (
            <Reveal key={category} delay={i * 0.05} className="mb-12 last:mb-0">
              <h2 className="mb-4 font-serif-luxury text-xl font-semibold text-navy-950 dark:text-white">
                {category}
              </h2>
              <Accordion items={faqs.filter((f) => f.category === category)} />
            </Reveal>
          ))}

          <div className="mt-4 flex flex-col items-center gap-4 rounded-3xl bg-sand-50 p-10 text-center dark:bg-navy-900">
            <h2 className="font-serif-luxury text-2xl font-semibold text-navy-950 dark:text-white">
              Still have a question?
            </h2>
            <p className="text-sm text-navy-700/70 dark:text-white/60">
              Reach out directly and our client services team will respond within one business day.
            </p>
            <Button href="/contact">Contact Us</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
