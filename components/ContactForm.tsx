"use client";

import { useState, type FormEvent } from "react";
import { z } from "zod";
import { MailOpen } from "lucide-react";
import { company } from "@/lib/content";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  organisation: z.string().trim().max(120, "Organisation name is too long."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(24, "Phone number is too long.").optional(),
  enquiryType: z.string().min(1, "Please choose an enquiry type."),
  candidates: z.string().trim().max(60, "This field is too long.").optional(),
  message: z.string().trim().min(10, "Please tell us a little more about your requirement (10+ characters)."),
});

type Fields = z.infer<typeof schema>;
type Errors = Partial<Record<keyof Fields, string>>;

const inputClass =
  "min-h-12 w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-faint focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100";

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data: Fields = {
      name: String(form.get("name") ?? ""),
      organisation: String(form.get("organisation") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      enquiryType: String(form.get("enquiryType") ?? ""),
      candidates: String(form.get("candidates") ?? ""),
      message: String(form.get("message") ?? ""),
    };
    const result = schema.safeParse(data);
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof Fields;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setSubmitted(false);
      return;
    }
    setErrors({});
    // No form backend is configured for this site yet (see docs/content-gaps.md, A5).
    // Compose a prefilled email instead of pretending to submit to a server.
    const v = result.data;
    const subject = `Website enquiry — ${v.enquiryType}`;
    const body = [
      `Name: ${v.name}`,
      v.organisation ? `Organisation: ${v.organisation}` : "",
      `Email: ${v.email}`,
      v.phone ? `Phone: ${v.phone}` : "",
      `Enquiry type: ${v.enquiryType}`,
      v.candidates ? `Approx. candidate volume: ${v.candidates}` : "",
      "",
      v.message,
    ]
      .filter(Boolean)
      .join("\n");
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  const field = (
    name: keyof Fields,
    label: string,
    opts: { required?: boolean; placeholder?: string; type?: string; autoComplete?: string } = {},
  ) => (
    <div>
      <label htmlFor={`f-${name}`} className="mb-1.5 block text-sm font-semibold text-ink">
        {label} {opts.required && <span className="text-red-600" aria-hidden>*</span>}
        {opts.required && <span className="sr-only">(required)</span>}
      </label>
      <input
        id={`f-${name}`}
        name={name}
        type={opts.type ?? "text"}
        required={opts.required}
        placeholder={opts.placeholder}
        autoComplete={opts.autoComplete}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `err-${name}` : undefined}
        className={inputClass}
      />
      {errors[name] && (
        <p id={`err-${name}`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8" aria-label="Enquiry form">
      <h2 className="text-xl font-bold text-primary-950">Tell us about your examination</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Share your exam type, approximate candidate volume, locations and timeline. We review every
        enquiry individually and respond during working hours ({company.hours}).
      </p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {field("name", "Full name", { required: true, autoComplete: "name", placeholder: "Your name" })}
        {field("organisation", "Organisation / institution", { placeholder: "School, company or body" })}
        {field("email", "Work email", { required: true, type: "email", autoComplete: "email", placeholder: "you@example.org" })}
        {field("phone", "Phone", { type: "tel", autoComplete: "tel", placeholder: "+91 …" })}
        <div>
          <label htmlFor="f-enquiryType" className="mb-1.5 block text-sm font-semibold text-ink">
            I am enquiring about <span className="text-red-600" aria-hidden>*</span>
          </label>
          <select id="f-enquiryType" name="enquiryType" required defaultValue="" aria-invalid={Boolean(errors.enquiryType)} aria-describedby={errors.enquiryType ? "err-enquiryType" : undefined} className={inputClass}>
            <option value="" disabled>Select one</option>
            <option>Online examinations (IBT)</option>
            <option>LAN / PXE offline CBT</option>
            <option>Hybrid test delivery</option>
            <option>AI proctoring</option>
            <option>Digi OMR evaluation</option>
            <option>Digi OSM on-screen marking</option>
            <option>AI question paper generator</option>
            <option>Biometric verification</option>
            <option>End-to-end examination programme</option>
            <option>Partnership</option>
            <option>Careers</option>
            <option>Something else</option>
          </select>
          {errors.enquiryType && (
            <p id="err-enquiryType" role="alert" className="mt-1.5 text-sm font-medium text-red-700">{errors.enquiryType}</p>
          )}
        </div>
        {field("candidates", "Approx. candidate volume", { placeholder: "e.g. 5,000 candidates · 12 centres" })}
      </div>

      <div className="mt-5">
        <label htmlFor="f-message" className="mb-1.5 block text-sm font-semibold text-ink">
          Requirement details <span className="text-red-600" aria-hidden>*</span>
        </label>
        <textarea
          id="f-message"
          name="message"
          required
          rows={5}
          placeholder="Exam type, dates, locations, delivery mode, evaluation needs, security level, and whether you need software only or end-to-end operations…"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "err-message" : undefined}
          className={`${inputClass} min-h-0 resize-y`}
        />
        {errors.message && (
          <p id="err-message" role="alert" className="mt-1.5 text-sm font-medium text-red-700">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-primary-700 sm:w-auto"
      >
        <MailOpen className="h-5 w-5" aria-hidden />
        Send via email
      </button>
      <p className="mt-3 text-sm leading-relaxed text-faint">
        This opens your email app with the message addressed to{" "}
        <a href={`mailto:${company.email}`} className="font-medium text-primary-700 hover:underline">{company.email}</a>.
        Prefer to talk first? Call {company.phones[0]} or {company.phones[1]}.
      </p>
      {submitted && (
        <p role="status" className="mt-4 rounded-lg bg-primary-50 px-4 py-3 text-sm font-medium text-primary-800 ring-1 ring-primary-100">
          Your email app should have opened with your enquiry prefilled. If it did not, please email us directly at {company.email}.
        </p>
      )}
    </form>
  );
}
