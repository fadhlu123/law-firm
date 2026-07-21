import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { Button } from "@/components/ui/Button";
import { testimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read what clients say about working with Emirates Elite Advocacy and Legal Consultants across corporate, disputes, family law, and regulatory matters.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="What Our Clients Say"
        description="Feedback shared by individuals and businesses we have represented across the UAE, published with consent."
      />

      <section className="bg-white py-24 dark:bg-navy-950">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((testimonial, i) => (
              <Reveal key={testimonial.id} delay={(i % 3) * 0.08}>
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>
          <div className="mt-14 flex flex-col items-center gap-4 rounded-3xl bg-sand-50 p-10 text-center dark:bg-navy-900">
            <h2 className="font-serif-luxury text-2xl font-semibold text-navy-950 dark:text-white">
              Ready to work with our team?
            </h2>
            <Button href="/book-consultation">Book a Consultation</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
