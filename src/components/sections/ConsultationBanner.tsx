import { ArrowRight, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { firm } from "@/data/firm";

export function ConsultationBanner() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20">
      <div className="absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-gold-500/10 blur-3xl" />
      <Container className="relative flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Free Initial Consultation
          </p>
          <h2 className="mt-3 max-w-xl font-serif-luxury text-3xl font-semibold text-white sm:text-4xl">
            Speak With a Lawyer About Your Matter Today
          </h2>
          <p className="mt-3 max-w-lg text-white/65">
            Every enquiry receives a confidential initial consultation and a
            clear view of your options, with no obligation.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="flex flex-col items-center gap-4 sm:flex-row">
          <Button href="/book-consultation" className="group">
            Book a Consultation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <a
            href={`tel:${firm.phoneHref}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-gold-400"
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} />
            {firm.phone}
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
