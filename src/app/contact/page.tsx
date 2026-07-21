import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { InstagramIcon, LinkedInIcon, XIcon, YouTubeIcon } from "@/components/ui/SocialIcons";
import { firm } from "@/data/firm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Emirates Elite Advocacy and Legal Consultants in Dubai — office address, phone, WhatsApp, email, and an online enquiry form.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Get in Touch With Our Team"
        description="We respond to all new enquiries within one business day. For urgent matters, call or WhatsApp us directly."
      />

      <section className="bg-white py-24 dark:bg-navy-950">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="space-y-6">
              <ContactInfoCard icon={MapPin} title="Office Address">
                {firm.addressLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </ContactInfoCard>
              <ContactInfoCard icon={Phone} title="Phone & WhatsApp">
                <a href={`tel:${firm.phoneHref}`} className="block hover:text-gold-600 dark:hover:text-gold-400">
                  {firm.phone}
                </a>
                <a
                  href={`https://wa.me/${firm.whatsappHref}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block hover:text-gold-600 dark:hover:text-gold-400"
                >
                  {firm.whatsapp} (WhatsApp)
                </a>
              </ContactInfoCard>
              <ContactInfoCard icon={Mail} title="Email">
                <a href={`mailto:${firm.email}`} className="block hover:text-gold-600 dark:hover:text-gold-400">
                  {firm.email}
                </a>
              </ContactInfoCard>
              <ContactInfoCard icon={Clock} title="Office Hours">
                {firm.officeHours.map((oh) => (
                  <span key={oh.days} className="block">
                    {oh.days}: {oh.hours}
                  </span>
                ))}
              </ContactInfoCard>

              <div className="flex gap-3 pt-2">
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
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-950/15 text-navy-700 transition-colors hover:border-gold-500 hover:text-gold-600 dark:border-white/20 dark:text-white/70 dark:hover:text-gold-400"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="rounded-3xl border border-navy-950/8 bg-sand-50 p-8 sm:p-10 dark:border-white/10 dark:bg-navy-900">
              <h2 className="font-serif-luxury text-2xl font-semibold text-navy-950 dark:text-white">
                Send Us an Enquiry
              </h2>
              <p className="mt-2 text-sm text-navy-700/70 dark:text-white/60">
                For a formal consultation booking, use our{" "}
                <a href="/book-consultation" className="font-semibold text-gold-600 underline dark:text-gold-400">
                  Book Consultation
                </a>{" "}
                page instead.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-sand-50 pb-24 dark:bg-navy-900">
        <Container>
          <Reveal>
            <div className="h-[420px] overflow-hidden rounded-3xl border border-navy-950/8 shadow-sm dark:border-white/10">
              <iframe
                title="Office location map"
                src={firm.mapEmbedSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

function ContactInfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-navy-950/8 p-6 dark:border-white/10">
      <div className="flex items-center gap-2.5">
        <Icon className="h-5 w-5 text-gold-600 dark:text-gold-400" strokeWidth={1.75} />
        <h3 className="font-semibold text-navy-950 dark:text-white">{title}</h3>
      </div>
      <div className="mt-2.5 space-y-0.5 text-sm text-navy-700/75 dark:text-white/60">
        {children}
      </div>
    </div>
  );
}
