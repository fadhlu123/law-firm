import { clsx } from "clsx";

export function Avatar({
  initials,
  size = "md",
  className,
}: {
  initials: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClasses = {
    sm: "h-12 w-12 text-sm",
    md: "h-20 w-20 text-xl",
    lg: "h-full w-full text-5xl",
  };

  return (
    <div
      className={clsx(
        "flex aspect-square items-center justify-center rounded-full bg-gradient-to-br from-navy-800 via-navy-700 to-navy-900 font-serif-luxury font-semibold text-gold-300 ring-1 ring-gold-500/30",
        sizeClasses[size],
        className,
      )}
    >
      {initials}
    </div>
  );
}
