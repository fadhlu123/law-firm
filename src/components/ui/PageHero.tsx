import Image from "next/image";
import { Container } from "./Container";
import { SkylineSilhouette } from "./SkylineSilhouette";
import { resolvePublicImage } from "@/lib/publicImage";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  const backgroundImage = resolvePublicImage("/images/page-headers/justice.jpg");

  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 sm:py-28">
      <div className="absolute inset-0">
        {backgroundImage ? (
          <Image
            src={backgroundImage}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-40"
            style={{ objectPosition: "center 35%" }}
            priority
          />
        ) : (
          <SkylineSilhouette className="absolute bottom-0 left-0 h-1/3 w-full text-navy-900/70" />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(195,154,82,0.28),_transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/30" />
      </div>
      <Container className="relative">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-serif-luxury text-4xl font-semibold leading-tight text-white sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
