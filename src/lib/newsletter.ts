/**
 * Newsletter form state.
 *
 * Deliberately *not* in the `"use server"` action file: in a Server Actions
 * module every export must be an async function, so a plain constant shipped
 * there arrives at the client as `undefined` and crashes the form on prerender.
 * State shape and initial value therefore live here, next to the other shared
 * form helpers.
 */

export type NewsletterState = {
  status: "idle" | "success" | "error";
  message: string;
  errors: Record<string, string>;
};

export const INITIAL_NEWSLETTER_STATE: NewsletterState = {
  status: "idle",
  message: "",
  errors: {},
};
