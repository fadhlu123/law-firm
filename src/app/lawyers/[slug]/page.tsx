import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, GraduationCap, Languages, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PhotoOrAvatar } from "@/components/ui/PhotoOrAvatar";
import { PracticeIcon } from "@/components/ui/PracticeIcon";
import { LinkedInIcon } from "@/components/ui/SocialIcons";
import { lawyers, getLawyerBySlug } from "@/data/lawyers";
import { getPracticeAreaBySlug } from "@/data/practiceAreas";
import { firm } from "@/data/firm";

export function generateStaticParams() {
  return lawyers.map((lawyer) => ({ slug: lawyer.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lawyer = getLawyerBySlug(slug);
  if (!lawyer) return {};

  return {
    title: lawyer.name,
    description: `${lawyer.name}, ${lawyer.position} at ${firm.name}.`,
  };
}

export default async function LawyerProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lawyer = getLawyerBySlug(slug);
  if (!lawyer) notFound();

  const practiceAreas = lawyer.practiceAreaSlugs
    .map((s) => getPracticeAreaBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(195,154,82,0.28),_transparent_60%)]" />
        <Container className="relative flex flex-col items-center gap-8 text-center sm:flex-row sm:items-end sm:text-left">
          <div className="h-32 w-32 shrink-0">
            <PhotoOrAvatar
              src={`/images/lawyers/${lawyer.slug}.jpg`}
              alt={lawyer.name}
              initials={lawyer.initials}
              size="lg"
              sizes="128px"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              {lawyer.experienceYears}+ Years of Practice
            </p>
            <h1 className="mt-2 font-serif-luxury text-3xl font-semibold text-white sm:text-4xl">
              {lawyer.name}
            </h1>
            <p className="mt-1 text-lg text-gold-300">{lawyer.position}</p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 dark:bg-navy-950">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Reveal>
              <h2 className="font-serif-luxury text-2xl font-semibold text-navy-950 dark:text-white">
                Biography
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-navy-700/80 dark:text-white/70">
                {lawyer.bio.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-12 font-serif-luxury text-2xl font-semibold text-navy-950 dark:text-white">
                Practice Areas
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {practiceAreas.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/practice-areas/${area.slug}`}
                    className="group flex items-center gap-3 rounded-xl border border-navy-950/8 p-4 hover:border-gold-500 dark:border-white/10"
                  >
                    <span className="text-gold-600 dark:text-gold-400">
                      <PracticeIcon name={area.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-medium text-navy-900 group-hover:text-gold-600 dark:text-white/85 dark:group-hover:text-gold-400">
                      {area.name}
                    </span>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="space-y-6">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-navy-950/8 p-6 dark:border-white/10">
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-navy-500 dark:text-white/50">
                  <GraduationCap className="h-4 w-4" strokeWidth={1.75} />
                  Education
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-navy-800 dark:text-white/75">
                  {lawyer.education.map((edu) => (
                    <li key={edu}>{edu}</li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="rounded-2xl border border-navy-950/8 p-6 dark:border-white/10">
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-navy-500 dark:text-white/50">
                  <Languages className="h-4 w-4" strokeWidth={1.75} />
                  Languages
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {lawyer.languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full bg-sand-100 px-3 py-1 text-xs font-medium text-navy-700 dark:bg-white/10 dark:text-white/70"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-2xl bg-navy-950 p-6 text-center">
                <p className="text-sm text-white/60">Get in touch directly</p>
                <div className="mt-4 flex justify-center gap-3">
                  <a
                    href={`mailto:${lawyer.email}`}
                    aria-label={`Email ${lawyer.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-gold-500 hover:text-gold-400"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                  <a
                    href={lawyer.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${lawyer.name} on LinkedIn`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-gold-500 hover:text-gold-400"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                </div>
                <Button href="/book-consultation" className="mt-5 w-full group">
                  Book an Appointment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
