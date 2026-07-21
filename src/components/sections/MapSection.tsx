import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { firm } from "@/data/firm";

export function MapSection() {
  return (
    <section className="bg-sand-50 py-24 dark:bg-navy-900">
      <Container className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <div className="h-full min-h-[360px] overflow-hidden rounded-3xl border border-navy-950/8 shadow-sm dark:border-white/10">
            <iframe
              title="Office location map"
              src={firm.mapEmbedSrc}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 360 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-2">
          <div className="flex h-full flex-col justify-center rounded-3xl border border-navy-950/8 bg-white p-8 dark:border-white/10 dark:bg-navy-950/40">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400">
              Visit Our Office
            </p>
            <h3 className="mt-3 font-serif-luxury text-2xl font-semibold text-navy-950 dark:text-white">
              Dubai, United Arab Emirates
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-navy-700/80 dark:text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600 dark:text-gold-400" strokeWidth={1.75} />
                {firm.addressLines.join(", ")}
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-600 dark:text-gold-400" strokeWidth={1.75} />
                <a href={`tel:${firm.phoneHref}`} className="hover:text-gold-600 dark:hover:text-gold-400">
                  {firm.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-600 dark:text-gold-400" strokeWidth={1.75} />
                <a href={`mailto:${firm.email}`} className="hover:text-gold-600 dark:hover:text-gold-400">
                  {firm.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-600 dark:text-gold-400" strokeWidth={1.75} />
                <span>
                  {firm.officeHours.map((oh) => `${oh.days}: ${oh.hours}`).join(" · ")}
                </span>
              </li>
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
