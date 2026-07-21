"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const items = [
  { href: "/case-results", label: "Case Results" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/faq", label: "FAQ" },
  { href: "/careers", label: "Careers" },
];

export function ResourcesDropdown() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium text-navy-900 hover:text-gold-600 dark:text-white/90 dark:hover:text-gold-400"
      >
        Resources
        <ChevronDown className="h-4 w-4" strokeWidth={1.75} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-full z-40 mt-1 w-52 overflow-hidden rounded-xl border border-navy-950/10 bg-white py-2 shadow-2xl dark:border-white/10 dark:bg-navy-900"
          >
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-2 text-sm font-medium text-navy-800 hover:bg-sand-100 hover:text-gold-600 dark:text-white/80 dark:hover:bg-white/5 dark:hover:text-gold-400"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
