import { Award, Globe2, MessageSquareText, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const reasons = [
  {
    icon: Award,
    title: "Recognised Standing",
    description:
      "Consistently ranked among Dubai's leading independent firms for corporate, disputes, and regulatory work.",
  },
  {
    icon: Globe2,
    title: "Cross-Border Fluency",
    description:
      "Direct coordination with correspondent counsel across the GCC, Europe, and Asia for multi-jurisdictional matters.",
  },
  {
    icon: ShieldCheck,
    title: "Partner-Level Attention",
    description:
      "A named partner oversees every matter from intake to resolution and never delegates it entirely to junior staff.",
  },
  {
    icon: MessageSquareText,
    title: "Transparent Communication",
    description:
      "Written fee estimates before work begins, and plain-language updates in Arabic or English throughout.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-navy-950 py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us"
          title="The Standard Our Clients Expect"
          description="Every engagement, regardless of size, receives the same discipline we bring to our most complex mandates."
          light
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 text-center transition-colors hover:bg-white/[0.06]">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-500/15 text-gold-400">
                  <reason.icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 font-serif-luxury text-lg font-semibold text-white">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {reason.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
