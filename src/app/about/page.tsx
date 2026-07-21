import type { Metadata } from "next";
import { CheckCircle2, Compass, HeartHandshake, ShieldCheck, Target } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { StatsSection } from "@/components/sections/StatsSection";
import { firm } from "@/data/firm";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Emirates Elite Advocacy and Legal Consultants — a Dubai law firm advising governments, institutions, and private clients across the UAE since 2006.",
};

const milestones = [
  { year: "2006", title: "Firm Founded", detail: "Edward Braham and Elizabeth Reeves establish the firm in Dubai with a four-lawyer Corporate and Disputes practice." },
  { year: "2011", title: "Arbitration Practice Launched", detail: "A dedicated Arbitration group is formed following a wave of DIAC and ICC instructions from the construction sector." },
  { year: "2015", title: "Abu Dhabi Capability", detail: "The firm expands its onshore capability to serve clients before the Abu Dhabi Judicial Department." },
  { year: "2019", title: "50th Team Member", detail: "The firm crosses 50 lawyers and consultants across ten practice groups." },
  { year: "2022", title: "Regulatory & Compliance Group", detail: "A standalone Compliance & Regulatory practice is launched to serve financial institutions and fintechs." },
  { year: "2026", title: "20 Practice Areas", detail: "The firm's practice now spans 20 dedicated areas, serving clients across 18 jurisdictions." },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    description: "We give clients candid advice, including when the honest answer isn't the one they hoped to hear.",
  },
  {
    icon: Target,
    title: "Precision",
    description: "Legal work that affects real businesses and real families deserves rigour, not approximation.",
  },
  {
    icon: HeartHandshake,
    title: "Partnership",
    description: "We act as an extension of our clients' teams, not an external vendor billing by the hour.",
  },
  {
    icon: Compass,
    title: "Discretion",
    description: "Many of our most important matters are never discussed publicly — that is exactly the point.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Two Decades of Legal Excellence in the UAE"
        description="Emirates Elite was founded on a simple premise: clients in the UAE deserve counsel with genuinely local command of the law, delivered with the discipline of an international practice."
      />

      <section className="bg-white py-24 dark:bg-navy-950">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400">
              Our Story
            </p>
            <h2 className="mt-3 font-serif-luxury text-3xl font-semibold text-navy-950 sm:text-4xl dark:text-white">
              Built in Dubai, for the way business is actually done here
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-navy-700/80 dark:text-white/70">
              <p>
                Founded in {firm.founded} by Edward Braham and Elizabeth
                Reeves, the firm began as a four-lawyer corporate and disputes
                practice serving government-linked entities and regional
                conglomerates. Both founders shared a conviction that clients
                in the UAE were too often forced to choose between a firm with
                genuine local expertise and one with international transaction
                discipline.
              </p>
              <p>
                Two decades later, that founding premise still defines how we
                practise. Every partner at the firm combines rigorous
                international training with hands-on experience navigating
                UAE courts, regulators, and commercial norms — because the two
                are inseparable in practice, whatever the marketing materials
                of larger firms might suggest.
              </p>
              <p>
                Today the firm advises across 20 practice areas, spanning
                corporate and disputes work through immigration, family law,
                and regulatory compliance, serving clients across 18
                jurisdictions from our Dubai headquarters, with a dedicated
                presence serving Abu Dhabi.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-navy-950/8 bg-sand-50 p-8 dark:border-white/10 dark:bg-navy-900">
              <h3 className="font-serif-luxury text-xl font-semibold text-navy-950 dark:text-white">
                Our Mission
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-700/80 dark:text-white/70">
                To deliver legal counsel of genuinely international calibre,
                grounded in an authentic command of UAE law, so that our
                clients can make confident decisions in one of the world&apos;s
                fastest-moving commercial jurisdictions.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  "Partner-led service on every matter, regardless of size",
                  "Bilingual practice across Arabic and English as standard",
                  "Transparent fee structures agreed before work begins",
                  "A single point of contact for multi-practice matters",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm text-navy-800 dark:text-white/80">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-600 dark:text-gold-400" strokeWidth={1.75} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-sand-50 py-24 dark:bg-navy-900">
        <Container>
          <SectionHeading
            eyebrow="Our Values"
            title="The Principles Behind Every Engagement"
            align="center"
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-navy-950/8 bg-white p-7 text-center dark:border-white/10 dark:bg-navy-950/40">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy-950 text-gold-400 dark:bg-white/10">
                    <value.icon className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-5 font-serif-luxury text-lg font-semibold text-navy-950 dark:text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-700/70 dark:text-white/60">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-24 dark:bg-navy-950">
        <Container>
          <SectionHeading
            eyebrow="Our Journey"
            title="Two Decades of Growth"
            align="center"
          />
          <div className="relative mt-16 max-w-3xl mx-auto">
            <div className="absolute left-[27px] top-2 bottom-2 w-px bg-navy-950/10 sm:left-1/2 dark:bg-white/10" />
            <div className="space-y-10">
              {milestones.map((milestone, i) => (
                <Reveal key={milestone.year} delay={i * 0.06}>
                  <div className="relative flex gap-6 sm:justify-center">
                    <div className="flex flex-col items-center sm:absolute sm:left-1/2 sm:-translate-x-1/2">
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy-950 font-serif-luxury text-xs font-semibold text-gold-400 ring-4 ring-white dark:bg-white/10 dark:ring-navy-950">
                        {milestone.year}
                      </span>
                    </div>
                    <div className={`sm:w-[calc(50%-3rem)] ${i % 2 === 0 ? "sm:mr-auto sm:text-right" : "sm:ml-auto"}`}>
                      <h3 className="font-serif-luxury text-lg font-semibold text-navy-950 dark:text-white">
                        {milestone.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-navy-700/70 dark:text-white/60">
                        {milestone.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <StatsSection />

      <section className="bg-navy-950 py-20">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-xl font-serif-luxury text-3xl font-semibold text-white">
            Meet the partners and consultants behind our practice
          </h2>
          <Button href="/lawyers">Meet Our Attorneys</Button>
        </Container>
      </section>
    </>
  );
}
