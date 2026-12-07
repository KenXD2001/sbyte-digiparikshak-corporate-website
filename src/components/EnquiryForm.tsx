"use client";

import { useActionState, useEffect, useRef } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import type { FormState } from "@/app/actions";

const inputCls =
  "min-h-12 w-full rounded-lg border border-line bg-paper px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-brand focus:outline-none aria-[invalid=true]:border-danger";
const labelCls = "mb-2 block text-[0.95rem] font-bold text-ink";
const errCls = "mt-2 flex items-center gap-1.5 text-[0.9rem] font-medium text-danger";

function Field({
  id, label, error, hint, children,
}: {
  id: string; label: string; error?: string; hint?: string; children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>{label}</label>
      {children}
      {hint && !error && <p className="mt-2 text-[0.88rem] text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className={errCls} role="alert">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden /> {error}
        </p>
      )}
    </div>
  );
}

export default function EnquiryForm({
  variant,
  action,
}: {
  variant: "demo" | "contact";
  action: (prev: FormState, fd: FormData) => Promise<FormState>;
}) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(action, {
    ok: false, message: "", errors: {},
  });
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.message && !state.ok) summaryRef.current?.focus();
  }, [state]);

  if (state.ok) {
    return (
      <div className="rounded-xl border border-line bg-brand-tint p-8" role="status">
        <CheckCircle2 className="h-9 w-9 text-success" aria-hidden />
        <h2 className="mt-4 text-[1.4rem]">Request received</h2>
        <p className="mt-3 max-w-[60ch] leading-relaxed text-body">{state.message}</p>
        <p className="mt-4 text-[0.95rem] text-muted">
          Prefer to talk now? Email <a className="font-semibold text-brand-deep underline" href="mailto:info@digiparikshak.com">info@digiparikshak.com</a> or call <a className="font-semibold text-brand-deep underline" href="tel:+917488051388">+91 7488051388</a>.
        </p>
      </div>
    );
  }

  const e = state.errors;
  const described = (id: string) => (e[id] ? `${id}-error` : undefined);

  return (
    <form action={formAction} noValidate className="space-y-6">
      {state.message && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="flex gap-3 rounded-lg border border-danger/30 bg-danger/5 p-4 text-danger outline-none"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <p className="font-medium">{state.message}</p>
        </div>
      )}

      {/* Honeypot — hidden from people, bots fill it */}
      <div className="hidden" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Full name *" error={e.name}>
          <input id="name" name="name" required autoComplete="name" placeholder="e.g. Priya Sharma"
            className={inputCls} aria-invalid={!!e.name} aria-describedby={described("name")} />
        </Field>
        <Field id="organisation" label={variant === "demo" ? "Organisation *" : "Organisation"} error={e.organisation}>
          <input id="organisation" name="organisation" required={variant === "demo"} autoComplete="organization"
            placeholder="University, board, or company" className={inputCls}
            aria-invalid={!!e.organisation} aria-describedby={described("organisation")} />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="email" label="Work email *" error={e.email}>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@organisation.edu"
            className={inputCls} aria-invalid={!!e.email} aria-describedby={described("email")} />
        </Field>
        <Field id="phone" label="Phone (optional)" error={e.phone} hint="Include country code, e.g. +91 …">
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+91 …"
            className={inputCls} aria-invalid={!!e.phone} aria-describedby={described("phone")} />
        </Field>
      </div>

      {variant === "demo" ? (
        <fieldset>
          <legend className={labelCls}>I am interested in</legend>
          <div className="flex flex-wrap gap-2">
            {["Online exams", "Offline exams", "Hybrid exams", "Digi OMR", "Digi OSM", "Digi Verse", "Dashboard", "AI question creation", "Biometric verification", "Not sure yet"].map((t) => (
              <label key={t} className="cursor-pointer">
                <input type="checkbox" name="topic" value={t} className="peer sr-only" />
                <span className="inline-flex min-h-11 items-center rounded-lg border border-line px-4 font-semibold text-body transition-colors peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand">
                  {t}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <Field id="topic" label="Enquiry topic">
          <select id="topic" name="topic" className={inputCls} defaultValue="General enquiry">
            {["General enquiry", "Examination programme", "Product question", "Partnership", "Support", "Careers", "Other"].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
      )}

      <Field
        id="message"
        label={variant === "demo" ? "About your examination (optional)" : "Your message *"}
        error={e.message}
        hint={variant === "demo" ? "Candidate volume, exam dates, modes — anything that helps us prepare." : undefined}
      >
        <textarea
          id="message" name="message" rows={5}
          required={variant === "contact"}
          placeholder={variant === "demo" ? "e.g. Entrance test for ~20,000 candidates, CSAT + descriptive, October window…" : "Tell us about your examination programme…"}
          className={`${inputCls} min-h-32`} aria-invalid={!!e.message} aria-describedby={described("message")}
        />
      </Field>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand px-7 text-[1rem] font-bold text-white transition-colors hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-60"
        aria-live="polite"
      >
        {pending ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Send className="h-5 w-5" aria-hidden />}
        {pending ? "Sending…" : variant === "demo" ? "Request demo" : "Send enquiry"}
      </button>
      <p className="text-[0.9rem] text-muted">
        We reply to enquiries personally. Your details are used only to respond to this request.
      </p>
    </form>
  );
}
