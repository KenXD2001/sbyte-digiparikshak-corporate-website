import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/**
 * Labelled form field with inline error.
 *
 * The three public forms (demo request, client onboarding, contact) all use
 * this so labels, hints, error styling and the `aria-describedby` wiring behave
 * identically — and so an error is never announced by colour alone.
 */
export function FormField({
  label,
  htmlFor,
  error,
  hint,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-strong">
        {label}
        {required && (
          <span className="ml-1 text-primary-600" aria-hidden>
            *
          </span>
        )}
      </label>
      {hint && <p className="mt-0.5 text-xs text-muted-text">{hint}</p>}
      <div className="mt-1.5">{children}</div>
      {error && (
        <p
          id={`${htmlFor}-error`}
          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-danger-600"
        >
          <CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}

/** Base input/select/textarea recipe — matches across every form on the site. */
export const fieldControl = cx(
  "w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-strong shadow-xs transition-colors",
  "placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-primary-600/30",
);

/** Chooses the border colour from the current error state. */
export function fieldBorder(hasError?: string): string {
  return hasError ? "border-danger-300" : "border-line";
}

/**
 * Checkbox-group label chip (used for module / delivery-mode selection).
 * `has-[:checked]` drives the selected state without any JS.
 */
export const choiceChip =
  "inline-flex cursor-pointer items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-body transition-colors hover:border-primary-300 hover:bg-primary-50 has-[:checked]:border-primary-600 has-[:checked]:bg-primary-50 has-[:checked]:text-primary-800";

export const checkboxControl =
  "h-4 w-4 rounded border-line-strong text-primary-600 focus:ring-primary-600";

/** Inline error paragraph for grouped controls (checkboxes, radios). */
export function GroupError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p
      id={id}
      className="mt-2 flex items-center gap-1.5 text-xs font-medium text-danger-600"
    >
      <CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden />
      {error}
    </p>
  );
}
