import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Article } from "@/data/types";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/news-insights/${article.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-navy-950/8 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-luxury)] dark:border-white/10 dark:bg-navy-900"
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-navy-950/5 px-3 py-1 text-xs font-semibold text-navy-800 dark:bg-white/10 dark:text-white/70">
          {article.category}
        </span>
        <span className="flex items-center gap-1 text-xs text-navy-700/50 dark:text-white/40">
          <Clock className="h-3 w-3" /> {article.readMinutes} min read
        </span>
      </div>
      <h3 className="mt-4 font-serif-luxury text-lg font-semibold leading-snug text-navy-950 dark:text-white">
        {article.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-700/70 dark:text-white/60">
        {article.excerpt}
      </p>
      <div className="mt-5 flex items-center justify-between border-t border-navy-950/8 pt-4 text-xs text-navy-700/60 dark:border-white/10 dark:text-white/50">
        <span>
          {new Date(article.date).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </span>
        <span className="flex items-center gap-1 font-semibold text-gold-600 dark:text-gold-400">
          Read
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
