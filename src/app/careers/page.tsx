import type { Metadata } from "next";
import { Briefcase, Globe2, GraduationCap, HeartHandshake } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { jobs } from "@/data/jobs";
import { firm } from "@/data/firm";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore career opportunities at Emirates Elite Advocacy and Legal Consultants, a leading Dubai law firm hiring across Corporate, Disputes, Immigration, and Tax practices.",
};

const benefits = [
  {
    icon: GraduationCap,
    title: "Professional Development",
    description: "Sponsored bar and continuing education, plus secondment opportunities with correspondent firms abroad.",
  },
  {
    icon: HeartHandshake,
    title: "Genuine Mentorship",
    description: "Every associate is paired with a partner sponsor who actively invests in their development, not just their billables.",
  },
  {
    icon: Globe2,
    title: "Cross-Border Exposure",
    description: "Work on matters spanning the GCC, Europe, and Asia alongside correspondent counsel from day one.",
  },
  {
    icon: Briefcase,
    title: "Real Responsibility",
    description: "Associates run their own case files under partner supervision — not years of document review before real work begins.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build Your Career at Emirates Elite"
        description="We hire lawyers and business professionals who want real responsibility early, genuine mentorship, and the chance to work on matters that matter across the UAE."
      />

      <section className="bg-white py-24 dark:bg-navy-950">
        <Container>
          <SectionHeading
            eyebrow="Why Join Us"
            title="A Firm That Invests in Its People"
            align="center"
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, i) => (
              <Reveal key={benefit.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-navy-950/8 bg-sand-50 p-7 text-center dark:border-white/10 dark:bg-navy-900">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy-950 text-gold-400 dark:bg-white/10">
                    <benefit.icon className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-5 font-serif-luxury text-lg font-semibold text-navy-950 dark:text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-700/70 dark:text-white/60">
                    {benefit.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand-50 py-24 dark:bg-navy-900">
        <Container>
          <SectionHeading eyebrow="Open Positions" title="Current Opportunities" />
          <div className="mt-12 space-y-4">
            {jobs.map((job, i) => (
              <Reveal key={job.slug} delay={(i % 6) * 0.05}>
                <div className="flex flex-col gap-4 rounded-2xl border border-navy-950/8 bg-white p-7 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:bg-navy-950/40">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-serif-luxury text-lg font-semibold text-navy-950 dark:text-white">
                        {job.title}
                      </h3>
                      <span className="rounded-full bg-navy-950/5 px-2.5 py-0.5 text-xs font-medium text-navy-700 dark:bg-white/10 dark:text-white/70">
                        {job.department}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-navy-700/60 dark:text-white/50">
                      {job.location} &middot; {job.type}
                    </p>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-navy-700/80 dark:text-white/65">
                      {job.description}
                    </p>
                    <ul className="mt-3 list-inside list-disc space-y-1 text-xs text-navy-700/60 dark:text-white/50">
                      {job.requirements.map((req) => (
                        <li key={req}>{req}</li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={`mailto:${firm.careersEmail}?subject=Application: ${encodeURIComponent(job.title)}`}
                    className="inline-flex shrink-0 items-center justify-center rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
                  >
                    Apply Now
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <p className="mt-10 text-center text-sm text-navy-700/70 dark:text-white/50">
              Don&apos;t see the right role?{" "}
              <a href={`mailto:${firm.careersEmail}`} className="font-semibold text-gold-600 underline dark:text-gold-400">
                Send us your CV
              </a>{" "}
              and we&apos;ll be in touch when a suitable position opens.
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
