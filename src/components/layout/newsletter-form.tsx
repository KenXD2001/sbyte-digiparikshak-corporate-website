"use client";

import { useActionState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { subscribeNewsletter } from "@/app/actions/newsletter";
import { INITIAL_NEWSLETTER_STATE } from "@/lib/newsletter";
import {
  FormAlert,
  FormLiveStatus,
} from "@/components/ui/form-status";

/**
 * Footer newsletter capture.
 *
 * Progressive enhancement: it is a plain `<form>` posting to a Server Action,
 * so it submits even before JavaScript hydrates. The inline pill is a label +
 * button pair rather than a bare input, which keeps the tap target honest on
 * touch devices.
 *
 * `tone="dark"` adapts the pill for the dark footer surface — same markup,
 * validation and Server Action, only the colours change.
 */
export function NewsletterForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  const [state, formAction, pending] = useActionState(
    subscribeNewsletter,
    INITIAL_NEWSLETTER_STATE,
  );
  const reduceMotion = useReducedMotion();

  if (state.status === "success") {
    return (
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex items-center gap-2 rounded-xl border border-success-200 bg-success-50 px-4 py-3 text-sm font-medium text-success-700"
      >
        <Check aria-hidden className="h-4 w-4" />
        {state.message}
      </motion.p>
    );
  }

  return (
    <form action={formAction} noValidate className="space-y-2">
      <FormLiveStatus message={state.message} />

      <label htmlFor="newsletter-email" className="sr-only">
        Work email address
      </label>
      <div
        className={`flex items-center gap-2 rounded-full border p-1.5 transition-colors focus-within:ring-2 ${
          dark
            ? "border-white/20 bg-white/10 focus-within:border-primary-300 focus-within:ring-primary-300/30"
            : "bg-white focus-within:ring-primary-100"
        } ${
          state.errors.email
            ? dark
              ? "border-danger-300 focus-within:border-danger-300"
              : "border-danger-300 focus-within:border-danger-300"
            : dark
              ? ""
              : "border-line-strong focus-within:border-primary-400"
        }`}
      >
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Work email"
          aria-invalid={Boolean(state.errors.email)}
          className={`min-w-0 flex-1 bg-transparent px-3 py-1.5 text-sm focus:outline-none ${
            dark
              ? "text-white placeholder:text-primary-100/50"
              : "text-strong placeholder:text-faint"
          }`}
        />
        <button
          type="submit"
          disabled={pending}
          aria-label="Subscribe to updates"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white transition-colors hover:bg-primary-700 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-60"
        >
          {pending ? (
            <span
              aria-hidden
              className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
            />
          ) : (
            <ArrowRight aria-hidden className="h-4 w-4" />
          )}
        </button>
      </div>

      {state.status === "error" && <FormAlert message={state.message} />}

      <p
        className={`text-xs leading-5 ${
          dark ? "text-primary-100/70" : "text-muted-text"
        }`}
      >
        Product updates and examination insights. No spam, unsubscribe anytime.
      </p>
    </form>
  );
}
