"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, CircleAlert, Send } from "lucide-react";

/**
 * Screen-reader announcement for form state.
 *
 * Kept separate from the visible alert because the visible alert also takes
 * focus (below) — a region that both announces and moves focus tends to be
 * read twice.
 */
export function FormLiveStatus({ message }: { message: string }) {
  return (
    <p aria-live="polite" role="status" className="sr-only">
      {message}
    </p>
  );
}

/**
 * Error summary. Focuses itself when it appears so keyboard and screen-reader
 * users are taken straight to "what went wrong" instead of hunting for the
 * highlighted field.
 */
export function FormAlert({ message }: { message: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, [message]);

  return (
    <div
      ref={ref}
      role="alert"
      tabIndex={-1}
      className="flex items-start gap-2.5 rounded-xl border border-danger-200 bg-danger-50 px-4 py-3.5 text-sm text-danger-800 focus-visible:outline-none"
    >
      <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <p>{message}</p>
    </div>
  );
}

/**
 * Success state shared by every form: one confident check, the confirmation
 * copy, and a fallback channel so a visitor who needs a faster answer is never
 * stranded on a dead end.
 */
export function FormSuccess({
  title,
  message,
  aside,
}: {
  title: string;
  message: string;
  aside?: React.ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-primary-200 bg-primary-50 p-8 text-center"
    >
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-600 text-white shadow-sm shadow-primary-600/30">
        <Check className="h-7 w-7" aria-hidden />
      </span>
      <h2 className="mt-5 text-2xl font-bold text-strong">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-body">
        {message}
      </p>
      {aside && <div className="mt-5 text-xs text-muted-text">{aside}</div>}
    </motion.div>
  );
}

/** Shared submit button for the public forms (pending state included). */
export function FormSubmit({
  label,
  pendingLabel,
  pending,
}: {
  label: string;
  pendingLabel: string;
  pending: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-primary-600/25 transition-colors hover:bg-primary-700 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
    >
      {pending ? (
        <>
          <span
            aria-hidden
            className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
          />
          {pendingLabel}
        </>
      ) : (
        <>
          <Send aria-hidden className="h-4 w-4" />
          {label}
        </>
      )}
    </button>
  );
}
