"use server";

import { field, validateEmail } from "@/lib/forms";
import { deliverSubmission } from "@/lib/form-delivery";
import type { NewsletterState } from "@/lib/newsletter";

/**
 * Newsletter capture.
 *
 * The footer form used to simulate success with a `setTimeout` and no
 * validation. It is now a real Server Action: the address is validated and
 * delivered through the same `FORM_ENDPOINT_URL` path as every other form, so
 * wiring a mailing list is a one-line environment change.
 */
export async function subscribeNewsletter(
  _prevState: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const email = field(formData, "email");

  const error = validateEmail(email);
  if (error) {
    return {
      status: "error",
      message: "Please enter a valid work email address.",
      errors: { email: error },
    };
  }

  await deliverSubmission({ form: "newsletter", email });

  return {
    status: "success",
    message: "You're on the list — we'll be in touch.",
    errors: {},
  };
}
