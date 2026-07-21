"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { practiceAreas } from "@/data/practiceAreas";
import { PracticeIcon } from "@/components/ui/PracticeIcon";
import { ArrowRight } from "lucide-react";

export function MegaMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          onMouseLeave={onClose}
          className="fixed inset-x-0 top-20 z-40 border-t border-navy-950/10 bg-white shadow-2xl dark:border-white/10 dark:bg-navy-900"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-8 gap-y-1 px-10 py-10 sm:grid-cols-2 lg:grid-cols-4">
            {practiceAreas.map((area) => (
              <Link
                key={area.slug}
                href={`/practice-areas/${area.slug}`}
                onClick={onClose}
                className="group flex items-start gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-sand-100 dark:hover:bg-white/5"
              >
                <span className="mt-0.5 shrink-0 text-gold-600 transition-transform group-hover:scale-110 dark:text-gold-400">
                  <PracticeIcon name={area.icon} className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-navy-950 dark:text-white">
                    {area.name}
                  </span>
                  <span className="mt-0.5 block text-xs leading-snug text-navy-700/70 dark:text-white/60">
                    {area.shortDescription}
                  </span>
                </span>
              </Link>
            ))}
          </div>
          <div className="border-t border-navy-950/10 bg-sand-50 px-10 py-4 dark:border-white/10 dark:bg-navy-950/40">
            <Link
              href="/practice-areas"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-600 dark:text-white dark:hover:text-gold-400"
            >
              View all practice areas
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
