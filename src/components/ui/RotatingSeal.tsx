import { Scale } from "lucide-react";

export function RotatingSeal({
  text = "TRUSTED LEGAL EXCELLENCE • EST. 2006 •",
  className = "",
}: {
  text?: string;
  className?: string;
}) {
  const pathId = "seal-path";

  return (
    <div className={`relative flex h-28 w-28 items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 100" className="animate-spin-slow h-full w-full text-gold-500">
        <path
          id={pathId}
          d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          fill="none"
        />
        <text fill="currentColor" fontSize="7.2" letterSpacing="1.5" fontWeight={600}>
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute flex h-11 w-11 items-center justify-center rounded-full bg-navy-950 text-gold-400">
        <Scale className="h-5 w-5" strokeWidth={1.75} />
      </span>
    </div>
  );
}
