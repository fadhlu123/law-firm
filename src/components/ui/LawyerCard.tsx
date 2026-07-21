import Link from "next/link";
import { Mail } from "lucide-react";
import { PhotoOrAvatar } from "./PhotoOrAvatar";
import { LinkedInIcon } from "./SocialIcons";
import type { Lawyer } from "@/data/types";

export function LawyerCard({ lawyer }: { lawyer: Lawyer }) {
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-navy-950/8 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-luxury)] dark:border-white/10 dark:bg-navy-900">
      <PhotoOrAvatar
        src={`/images/lawyers/${lawyer.slug}.jpg`}
        alt={lawyer.name}
        initials={lawyer.initials}
        size="md"
      />
      <h3 className="mt-5 font-serif-luxury text-xl font-semibold text-navy-950 dark:text-white">
        {lawyer.name}
      </h3>
      <p className="text-sm font-medium text-gold-600 dark:text-gold-400">{lawyer.position}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-700/70 dark:text-white/60">
        {lawyer.bio[0]}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {lawyer.languages.map((lang) => (
          <span
            key={lang}
            className="rounded-full bg-sand-100 px-2.5 py-1 text-[11px] font-medium text-navy-700 dark:bg-white/10 dark:text-white/70"
          >
            {lang}
          </span>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-navy-950/8 pt-5 dark:border-white/10">
        <div className="flex gap-2">
          <a
            href={`mailto:${lawyer.email}`}
            aria-label={`Email ${lawyer.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-navy-950/15 text-navy-700 hover:border-gold-500 hover:text-gold-600 dark:border-white/20 dark:text-white/70"
          >
            <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
          <a
            href={lawyer.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label={`${lawyer.name} on LinkedIn`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-navy-950/15 text-navy-700 hover:border-gold-500 hover:text-gold-600 dark:border-white/20 dark:text-white/70"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
          </a>
        </div>
        <Link
          href={`/lawyers/${lawyer.slug}`}
          className="text-sm font-semibold text-navy-950 group-hover:text-gold-600 dark:text-white dark:group-hover:text-gold-400"
        >
          View Profile →
        </Link>
      </div>
    </div>
  );
}
