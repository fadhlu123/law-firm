"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { CheckCircle2, UploadCloud } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { practiceAreas } from "@/data/practiceAreas";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(6, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  nationality: z.string().min(2, "Please enter your nationality"),
  country: z.string().min(2, "Please enter your country of residence"),
  practiceArea: z.string().min(1, "Please select a practice area"),
  preferredDate: z.string().min(1, "Please select a preferred date"),
  preferredTime: z.string().min(1, "Please select a preferred time"),
  message: z.string().min(10, "Please provide a few more details (min. 10 characters)"),
});

type FormValues = z.infer<typeof schema>;

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
];

export function BookConsultationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit() {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitted(true);
    reset();
    setFileName(null);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-gold-500/30 bg-gold-500/5 p-12 text-center">
        <CheckCircle2 className="h-12 w-12 text-gold-600 dark:text-gold-400" strokeWidth={1.5} />
        <h3 className="font-serif-luxury text-2xl font-semibold text-navy-950 dark:text-white">
          Consultation Requested
        </h3>
        <p className="max-w-md text-sm text-navy-700/70 dark:text-white/60">
          Thank you. Our client services team will confirm your appointment
          by phone or email within one business day.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-2 text-sm font-semibold text-gold-600 underline dark:text-gold-400"
        >
          Book another consultation
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Full Name" error={errors.name?.message}>
          <input {...register("name")} type="text" className="form-input" placeholder="Your Full Name" />
        </Field>
        <Field label="Phone Number" error={errors.phone?.message}>
          <input {...register("phone")} type="tel" className="form-input" placeholder="+971 5X XXX XXXX" />
        </Field>
      </div>

      <Field label="Email Address" error={errors.email?.message}>
        <input {...register("email")} type="email" className="form-input" placeholder="email@example.com" />
      </Field>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Nationality" error={errors.nationality?.message}>
          <input {...register("nationality")} type="text" className="form-input" placeholder="e.g. British" />
        </Field>
        <Field label="Country of Residence" error={errors.country?.message}>
          <input {...register("country")} type="text" className="form-input" placeholder="e.g. United Arab Emirates" />
        </Field>
      </div>

      <Field label="Practice Area" error={errors.practiceArea?.message}>
        <select {...register("practiceArea")} className="form-input" defaultValue="">
          <option value="" disabled>
            Select a practice area
          </option>
          {practiceAreas.map((area) => (
            <option key={area.slug} value={area.slug}>
              {area.name}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Preferred Date" error={errors.preferredDate?.message}>
          <input {...register("preferredDate")} type="date" className="form-input" />
        </Field>
        <Field label="Preferred Time" error={errors.preferredTime?.message}>
          <select {...register("preferredTime")} className="form-input" defaultValue="">
            <option value="" disabled>
              Select a time
            </option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Message" error={errors.message?.message}>
        <textarea
          {...register("message")}
          rows={5}
          className="form-input resize-none"
          placeholder="Briefly describe your matter..."
        />
      </Field>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-navy-800 dark:text-white/80">
          Supporting Documents (optional)
        </span>
        <div className="flex items-center gap-3 rounded-xl border border-dashed border-navy-950/20 bg-sand-50 px-4 py-4 dark:border-white/20 dark:bg-white/5">
          <UploadCloud className="h-5 w-5 shrink-0 text-navy-500 dark:text-white/50" strokeWidth={1.75} />
          <div className="flex-1 text-sm text-navy-700/70 dark:text-white/60">
            {fileName ?? "PDF, DOCX, or JPG up to 10MB"}
          </div>
          <label className="cursor-pointer rounded-full border border-navy-950/15 px-4 py-1.5 text-xs font-semibold text-navy-900 hover:bg-navy-950/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10">
            Browse
            <input
              type="file"
              className="hidden"
              onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
            />
          </label>
        </div>
      </label>

      <Button type="submit" className="w-full">
        {isSubmitting ? "Submitting..." : "Request Consultation"}
      </Button>
      <p className="text-center text-xs text-navy-500 dark:text-white/40">
        Submitting this form does not create a lawyer-client relationship until confirmed by our team.
      </p>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-navy-800 dark:text-white/80">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600 dark:text-red-400">{error}</span>}
    </label>
  );
}
