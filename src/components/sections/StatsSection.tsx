import { Award, Gavel, Globe2, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { firm } from "@/data/firm";

const icons = [Award, Gavel, Users, Globe2];

export function StatsSection() {
  return (
    <section className="bg-linear-to-r from-gold-600 via-gold-500 to-gold-600 py-14">
      <Container>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {firm.stats.map((stat, i) => {
            const Icon = icons[i] ?? Award;
            return (
              <Reveal key={stat.label} delay={i * 0.08} className="flex flex-col items-center gap-3 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-950/15 text-navy-950">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <p className="font-serif-luxury text-3xl font-semibold text-navy-950 sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs font-semibold uppercase tracking-wide text-navy-950/70 sm:text-sm">
                  {stat.label}
                </p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
