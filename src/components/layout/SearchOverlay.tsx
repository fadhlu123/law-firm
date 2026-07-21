"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { practiceAreas } from "@/data/practiceAreas";
import { lawyers } from "@/data/lawyers";
import { articles } from "@/data/articles";

export function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;

    return {
      practiceAreas: practiceAreas
        .filter((p) => p.name.toLowerCase().includes(q))
        .slice(0, 5),
      lawyers: lawyers.filter((l) => l.name.toLowerCase().includes(q)).slice(0, 5),
      articles: articles
        .filter((a) => a.title.toLowerCase().includes(q))
        .slice(0, 5),
    };
  }, [query]);

  const hasResults =
    results &&
    (results.practiceAreas.length || results.lawyers.length || results.articles.length);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-navy-950/70 px-4 pt-24 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-navy-900"
          >
            <div className="flex items-center gap-3 border-b border-navy-950/10 px-5 py-4 dark:border-white/10">
              <Search className="h-5 w-5 shrink-0 text-navy-500" strokeWidth={1.75} />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search practice areas, lawyers, insights..."
                className="w-full bg-transparent text-sm text-navy-950 outline-none placeholder:text-navy-500/60 dark:text-white"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="shrink-0 rounded-full p-1 text-navy-500 hover:bg-navy-950/5 dark:hover:bg-white/10"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            {query.trim() && (
              <div className="max-h-96 overflow-y-auto p-2">
                {!hasResults && (
                  <p className="px-3 py-6 text-center text-sm text-navy-500">
                    No results for &ldquo;{query}&rdquo;.
                  </p>
                )}
                {results && results.practiceAreas.length > 0 && (
                  <ResultGroup label="Practice Areas">
                    {results.practiceAreas.map((p) => (
                      <ResultLink
                        key={p.slug}
                        href={`/practice-areas/${p.slug}`}
                        label={p.name}
                        onClick={onClose}
                      />
                    ))}
                  </ResultGroup>
                )}
                {results && results.lawyers.length > 0 && (
                  <ResultGroup label="Lawyers">
                    {results.lawyers.map((l) => (
                      <ResultLink
                        key={l.slug}
                        href={`/lawyers/${l.slug}`}
                        label={l.name}
                        onClick={onClose}
                      />
                    ))}
                  </ResultGroup>
                )}
                {results && results.articles.length > 0 && (
                  <ResultGroup label="Insights">
                    {results.articles.map((a) => (
                      <ResultLink
                        key={a.slug}
                        href={`/news-insights/${a.slug}`}
                        label={a.title}
                        onClick={onClose}
                      />
                    ))}
                  </ResultGroup>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ResultGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="px-2 py-2">
      <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wider text-navy-500">
        {label}
      </p>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

function ResultLink({
  href,
  label,
  onClick,
}: {
  href: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block rounded-lg px-3 py-2 text-sm text-navy-800 hover:bg-navy-950/5 dark:text-white/85 dark:hover:bg-white/10"
    >
      {label}
    </Link>
  );
}
