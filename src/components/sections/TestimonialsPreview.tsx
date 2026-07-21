import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { testimonials } from "@/data/testimonials";

const featured = testimonials.slice(0, 3);

export function TestimonialsPreview() {
  return (
    <section className="bg-sand-50 py-24 dark:bg-navy-900">
      <Container>
        <SectionHeading
          eyebrow="Client Testimonials"
          title="What Our Clients Say"
          description="Feedback from the individuals and businesses we've represented across the UAE."
          align="center"
        />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((testimonial, i) => (
            <Reveal key={testimonial.id} delay={i * 0.08}>
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/testimonials" variant="ghost">
            Read more client stories
          </Button>
        </div>
      </Container>
    </section>
  );
}
