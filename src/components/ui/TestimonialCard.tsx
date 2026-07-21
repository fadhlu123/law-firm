import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/data/types";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-navy-950/8 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-navy-900">
      <Quote className="h-7 w-7 text-gold-500/50" strokeWidth={1.5} />
      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-navy-800 dark:text-white/80">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-5 flex items-center gap-0.5">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />
        ))}
      </div>
      <div className="mt-3 border-t border-navy-950/8 pt-4 dark:border-white/10">
        <p className="text-sm font-semibold text-navy-950 dark:text-white">
          {testimonial.clientName}
        </p>
        <p className="text-xs text-navy-700/60 dark:text-white/50">{testimonial.clientTitle}</p>
      </div>
    </div>
  );
}
