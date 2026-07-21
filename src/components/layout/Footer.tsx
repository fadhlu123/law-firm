"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { firm } from "@/data/firm";
import { practiceAreas } from "@/data/practiceAreas";
import { Container } from "@/components/ui/Container";
import { InstagramIcon, LinkedInIcon, XIcon, YouTubeIcon } from "@/components/ui/SocialIcons";

const featuredAreas = practiceAreas.slice(0, 8);

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-navy-950 text-white/80">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 font-serif-luxury text-base font-semibold text-gold-400">
                {firm.monogram}
              </span>
              <span className="font-serif-luxury text-lg font-semibold text-white">
                {firm.shortName}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {firm.descriptionShort}
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { href: firm.social.linkedin, Icon: LinkedInIcon, label: "LinkedIn" },
                { href: firm.social.instagram, Icon: InstagramIcon, label: "Instagram" },
                { href: firm.social.twitter, Icon: XIcon, label: "X" },
                { href: firm.social.youtube, Icon: YouTubeIcon, label: "YouTube" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold-500 hover:text-gold-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
              Practice Areas
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              {featuredAreas.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/practice-areas/${area.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
              Firm
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              {[
                { href: "/about", label: "About Us" },
                { href: "/lawyers", label: "Attorneys" },
                { href: "/case-results", label: "Case Results" },
                { href: "/testimonials", label: "Testimonials" },
                { href: "/news-insights", label: "News & Insights" },
                { href: "/faq", label: "FAQ" },
                { href: "/careers", label: "Careers" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
              Get In Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" strokeWidth={1.75} />
                <span>{firm.addressLines.join(", ")}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" strokeWidth={1.75} />
                <a href={`tel:${firm.phoneHref}`} className="hover:text-white">
                  {firm.phone}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" strokeWidth={1.75} />
                <a href={`mailto:${firm.email}`} className="hover:text-white">
                  {firm.email}
                </a>
              </li>
            </ul>

            <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
              Newsletter
            </h3>
            <p className="mt-3 text-sm text-white/60">
              Legal updates and regulatory insights for the UAE, sent monthly.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
                setEmail("");
              }}
              className="mt-3 flex gap-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-gold-500 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
              >
                Join
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs text-gold-400">
                Thank you — you&apos;re subscribed to our insights list.
              </p>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {firm.legalName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
