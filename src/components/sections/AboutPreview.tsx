import Image from "next/image";
import { CheckCircle2, Scale } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { firm } from "@/data/firm";

const points = [
  "Partner-led matters from intake through resolution",
  "Bilingual practice across Arabic and English",
  "Coordinated cross-border capability across the GCC and beyond",
  "Transparent, written fee estimates before work begins",
];

export function AboutPreview({
  primaryImageSrc,
  secondaryImageSrc,
}: {
  primaryImageSrc: string | null;
  secondaryImageSrc: string | null;
}) {
  return (
    <section className="bg-white py-24 dark:bg-navy-950">
      <Container className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto max-w-md pb-10 pl-6 pt-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-navy-950/8 shadow-[var(--shadow-luxury)] dark:border-white/10">
              {primaryImageSrc ? (
                <Image
                  src={primaryImageSrc}
                  alt={`${firm.name} office`}
                  fill
                  sizes="420px"
                  className="object-cover"
                  style={{ objectPosition: "40% center" }}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(195,154,82,0.18),transparent_55%)] bg-navy-950">
                  <Scale className="h-20 w-20 text-gold-500/30" strokeWidth={1} />
                </div>
              )}
            </div>

            <div className="absolute -left-2 top-0 h-36 w-28 overflow-hidden rounded-2xl border-4 border-white shadow-xl dark:border-navy-950 sm:h-40 sm:w-32">
              {secondaryImageSrc ? (
                <Image
                  src={secondaryImageSrc}
                  alt={`${firm.name} team`}
                  fill
                  sizes="130px"
                  className="object-cover"
                  style={{ objectPosition: "85% 40%" }}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gold-500/15">
                  <Scale className="h-8 w-8 text-gold-600" strokeWidth={1.25} />
                </div>
              )}
            </div>

            <div className="absolute -bottom-2 right-0 max-w-[15rem] rounded-2xl bg-navy-950 p-5 shadow-2xl">
              <p className="font-serif-luxury text-sm leading-snug text-white">
                &ldquo;Counsel of genuinely international calibre, with a local
                command of UAE law.&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-2.5 border-t border-white/10 pt-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500/20 font-serif-luxury text-xs font-semibold text-gold-300">
                  EB
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">Edward Braham</p>
                  <p className="text-[11px] text-white/50">Managing Partner</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400">
            About The Firm
          </p>
          <h2 className="mt-3 font-serif-luxury text-3xl font-semibold tracking-tight text-navy-950 sm:text-4xl dark:text-white">
            Two decades of legal excellence, built for the UAE
          </h2>
          <p className="mt-5 text-base leading-relaxed text-navy-700/80 dark:text-white/70">
            Since {firm.founded}, {firm.shortName} has advised government entities,
            regional conglomerates, and private clients across corporate,
            disputes, and regulatory matters. Our lawyers combine international
            training with a genuinely local command of UAE law, Sharia
            principles, and the practical realities of doing business across
            the Emirates.
          </p>
          <ul className="mt-7 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-navy-800 dark:text-white/80">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-600 dark:text-gold-400" strokeWidth={1.75} />
                {point}
              </li>
            ))}
          </ul>
          <Button href="/about" variant="ghost" className="mt-8">
            Learn more about our firm
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
