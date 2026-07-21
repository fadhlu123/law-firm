"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Scale, ShieldCheck, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { RotatingSeal } from "@/components/ui/RotatingSeal";
import { firm } from "@/data/firm";
import { lawyers } from "@/data/lawyers";

export function Hero({
  primaryImageSrc,
  secondaryVideoSrc,
}: {
  primaryImageSrc: string | null;
  secondaryVideoSrc: string | null;
}) {
  const trustAvatars = lawyers.slice(0, 4);

  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(195,154,82,0.22),_transparent_55%)]" />
        <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:64px_64px]" />
      </div>

      <Container className="relative z-10 grid grid-cols-1 items-center gap-16 pt-28 pb-24 lg:grid-cols-2 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
            <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
            Dubai, United Arab Emirates &middot; Est. {firm.founded}
          </span>

          <h1 className="mt-7 font-serif-luxury text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]">
            Trusted Legal Excellence
            <br />
            <span className="gold-shimmer">Across the UAE</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            {firm.shortName} advises governments, institutions, and private clients on
            the matters that matter most — with the discretion, precision, and
            partner-level attention a Dubai law firm of record should provide.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button href="/book-consultation" className="group">
              Book a Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
            </Button>
            <Button href="/practice-areas" variant="secondary">
              Explore Practice Areas
            </Button>
          </div>

          <div className="mt-9 flex items-center gap-4">
            <div className="flex -space-x-3">
              {trustAvatars.map((lawyer) => (
                <Avatar
                  key={lawyer.slug}
                  initials={lawyer.initials}
                  size="sm"
                  className="ring-2 ring-navy-950"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />
                ))}
              </div>
              <p className="mt-0.5 text-xs font-medium text-white/60">
                Trusted by {firm.stats[1].value.toLocaleString()}+ clients across the UAE
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto hidden aspect-[4/5] w-full max-w-md lg:block"
        >
          <div className="absolute inset-0 rounded-[2rem] border border-gold-500/20 bg-navy-900/60 shadow-2xl">
            {primaryImageSrc ? (
              <Image
                src={primaryImageSrc}
                alt={firm.name}
                fill
                sizes="420px"
                className="rounded-[2rem] object-cover"
                style={{ objectPosition: "70% 35%" }}
                priority
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-[2rem] bg-[radial-gradient(circle_at_30%_20%,rgba(195,154,82,0.25),transparent_55%)]">
                <Scale className="h-24 w-24 text-gold-500/30" strokeWidth={1} />
              </div>
            )}
          </div>

          <div className="absolute -left-8 bottom-16 h-40 w-32 overflow-hidden rounded-2xl border-4 border-navy-950 bg-navy-800 shadow-xl sm:-left-10">
            {secondaryVideoSrc ? (
              <video
                src={secondaryVideoSrc}
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_70%_30%,rgba(195,154,82,0.2),transparent_60%)]">
                <ShieldCheck className="h-9 w-9 text-gold-500/40" strokeWidth={1.25} />
              </div>
            )}
          </div>

          <div className="absolute -right-4 -top-4 rounded-full bg-navy-950/80 p-1.5 backdrop-blur">
            <RotatingSeal />
          </div>

          <div className="absolute -bottom-6 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl bg-white p-4 shadow-2xl dark:bg-navy-900">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {trustAvatars.slice(0, 3).map((lawyer) => (
                  <Avatar
                    key={lawyer.slug}
                    initials={lawyer.initials}
                    size="sm"
                    className="ring-2 ring-white dark:ring-navy-900"
                  />
                ))}
              </div>
              <div>
                <p className="font-serif-luxury text-lg font-semibold text-navy-950 dark:text-white">
                  {firm.stats[3].value}+ Jurisdictions
                </p>
                <p className="text-xs text-navy-700/60 dark:text-white/50">Cross-border capability</p>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
