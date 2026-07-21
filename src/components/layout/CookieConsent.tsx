"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "amr-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  function respond(choice: "accepted" | "declined") {
    localStorage.setItem(STORAGE_KEY, choice);
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-navy-950/10 bg-white/95 px-5 py-5 backdrop-blur dark:border-white/10 dark:bg-navy-950/95"
        >
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <p className="text-sm text-navy-800 dark:text-white/70">
              We use cookies to improve your experience on our site and analyse traffic. Read our{" "}
              <Link href="/privacy-policy" className="font-medium text-gold-600 underline dark:text-gold-400">
                Privacy Policy
              </Link>{" "}
              to learn more.
            </p>
            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => respond("declined")}
                className="rounded-full border border-navy-950/15 px-5 py-2 text-sm font-medium text-navy-900 hover:bg-navy-950/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => respond("accepted")}
                className="rounded-full bg-gold-500 px-5 py-2 text-sm font-semibold text-navy-950 hover:bg-gold-400"
              >
                Accept All
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
