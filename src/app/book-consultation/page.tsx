import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { BookConsultationForm } from "@/components/forms/BookConsultationForm";
import { firm } from "@/data/firm";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Book a confidential consultation with a partner at Emirates Elite Advocacy and Legal Consultants. Tell us about your matter and preferred date and time.",
};

const expectations = [
  "Confirmation by phone or email within one business day",
  "A confidential discussion with a partner in the relevant practice area",
  "A clear view of your options and likely next steps",
  "A written fee estimate before any formal engagement begins",
];

export default function BookConsultationPage() {
  return (
    <>
      <PageHero
        eyebrow="Book a Consultation"
        title="Schedule Your Confidential Consultation"
        description="Tell us about your matter and your preferred date and time, and our client services team will confirm an appointment with the right partner."
      />

      <section className="bg-white py-24 dark:bg-navy-950">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <h2 className="font-serif-luxury text-2xl font-semibold text-navy-950 dark:text-white">
              What to Expect
            </h2>
            <ul className="mt-5 space-y-4">
              {expectations.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-navy-800 dark:text-white/75">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-600 dark:text-gold-400" strokeWidth={1.75} />
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-2xl bg-navy-950 p-7 text-white">
              <p className="text-sm text-white/60">Prefer to speak directly?</p>
              <a href={`tel:${firm.phoneHref}`} className="mt-1 block font-serif-luxury text-xl font-semibold text-gold-300">
                {firm.phone}
              </a>
              <a
                href={`https://wa.me/${firm.whatsappHref}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-sm font-semibold text-white underline decoration-gold-400 underline-offset-4"
              >
                Message us on WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="rounded-3xl border border-navy-950/8 bg-sand-50 p-8 sm:p-10 dark:border-white/10 dark:bg-navy-900">
              <BookConsultationForm />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
