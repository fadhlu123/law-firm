import Image from "next/image";
import { clsx } from "clsx";
import { resolvePublicImage } from "@/lib/publicImage";
import { Avatar } from "./Avatar";

export function PhotoOrAvatar({
  src,
  alt,
  initials,
  size = "md",
  className,
  sizes,
}: {
  src: string;
  alt: string;
  initials: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  sizes?: string;
}) {
  const resolved = resolvePublicImage(src);

  if (!resolved) {
    return <Avatar initials={initials} size={size} className={className} />;
  }

  return (
    <div className={clsx("relative aspect-square overflow-hidden rounded-full", className)}>
      <Image
        src={resolved}
        alt={alt}
        fill
        sizes={sizes ?? "160px"}
        className="object-cover"
      />
    </div>
  );
}
