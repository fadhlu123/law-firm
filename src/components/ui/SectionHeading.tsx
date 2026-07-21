import { clsx } from "clsx";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal>
      <div
        className={clsx(
          "max-w-2xl",
          align === "center" && "mx-auto text-center",
          className,
        )}
      >
        {eyebrow && (
          <p
            className={clsx(
              "mb-3 text-xs font-semibold uppercase tracking-[0.2em]",
              light ? "text-gold-300" : "text-gold-600",
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={clsx(
            "font-serif-luxury text-3xl font-semibold tracking-tight sm:text-4xl",
            light ? "text-white" : "text-navy-950 dark:text-white",
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={clsx(
              "mt-4 text-base leading-relaxed sm:text-lg",
              light ? "text-white/75" : "text-navy-700/80 dark:text-white/70",
            )}
          >
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}
