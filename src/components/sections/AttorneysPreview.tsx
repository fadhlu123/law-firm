import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { LawyerCard } from "@/components/ui/LawyerCard";
import { lawyers } from "@/data/lawyers";

const featured = lawyers.slice(0, 4);

export function AttorneysPreview() {
  return (
    <section className="bg-white py-24 dark:bg-navy-950">
      <Container>
        <SectionHeading
          eyebrow="Our People"
          title="Meet Our Attorneys"
          description="Partners and senior counsel who lead every matter personally, from first consultation to resolution."
          align="center"
        />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((lawyer, i) => (
            <Reveal key={lawyer.slug} delay={i * 0.08}>
              <LawyerCard lawyer={lawyer} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/lawyers" variant="ghost">
            View all attorneys
          </Button>
        </div>
      </Container>
    </section>
  );
}
