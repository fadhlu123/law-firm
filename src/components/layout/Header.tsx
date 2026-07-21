"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { clsx } from "clsx";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { firm } from "@/data/firm";
import { MegaMenu } from "./MegaMenu";
import { ResourcesDropdown } from "./ResourcesDropdown";
import { SearchOverlay } from "./SearchOverlay";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { href: "/about", label: "About Us" },
  { href: "/lawyers", label: "Attorneys" },
  { href: "/news-insights", label: "Insights" },
];

const mobileLinks = [
  { href: "/about", label: "About Us" },
  { href: "/lawyers", label: "Attorneys" },
  { href: "/case-results", label: "Case Results" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/news-insights", label: "Insights" },
  { href: "/faq", label: "FAQ" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white shadow-sm dark:bg-navy-950 border-b border-navy-950/10 dark:border-white/10"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-950 font-serif-luxury text-base font-semibold text-gold-400 dark:bg-white/10">
            {firm.monogram}
          </span>
          <span className="hidden whitespace-nowrap font-serif-luxury text-lg font-semibold text-navy-950 sm:inline dark:text-white">
            {firm.shortName}
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex">
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium text-navy-900 hover:text-gold-600 dark:text-white/90 dark:hover:text-gold-400"
            >
              Practice Areas
              <ChevronDown className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <MegaMenu open={megaOpen} onClose={() => setMegaOpen(false)} />
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium text-navy-900 hover:text-gold-600 dark:text-white/90 dark:hover:text-gold-400"
            >
              {link.label}
            </Link>
          ))}
          <ResourcesDropdown />
          <Link
            href="/contact"
            className="whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium text-navy-900 hover:text-gold-600 dark:text-white/90 dark:hover:text-gold-400"
          >
            Contact
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            aria-label="Search"
            onClick={() => setSearchOpen(true)}
            className="rounded-full p-2.5 text-navy-900 hover:bg-navy-950/5 dark:text-white/90 dark:hover:bg-white/10"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </button>
          <ThemeToggle className="rounded-full p-2.5 text-navy-900 hover:bg-navy-950/5 dark:text-white/90 dark:hover:bg-white/10" />
          <div className="ml-1 hidden md:block">
            <Button href="/book-consultation" className="whitespace-nowrap">
              Book Consultation
            </Button>
          </div>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="ml-1 rounded-full p-2.5 text-navy-900 hover:bg-navy-950/5 xl:hidden dark:text-white/90 dark:hover:bg-white/10"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-navy-950/10 bg-white px-5 py-4 xl:hidden dark:border-white/10 dark:bg-navy-950">
          <nav className="flex flex-col gap-1">
            <Link
              href="/practice-areas"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-navy-900 hover:bg-navy-950/5 dark:text-white dark:hover:bg-white/10"
            >
              Practice Areas
            </Link>
            {mobileLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-navy-900 hover:bg-navy-950/5 dark:text-white dark:hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
            <Button href="/book-consultation" className="mt-3 w-full">
              Book Consultation
            </Button>
          </nav>
        </div>
      )}

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
