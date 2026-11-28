"use server";

import {
  CONTACT_TOPICS,
  type ContactState,
} from "./schema";
import { field, validateEmail, validatePhone } from "@/lib/forms";
import { deliverSubmission } from "@/lib/form-delivery";

/**
 * Handles the general contact form.
 *
 * Validation runs on the server so the form still works (and still rejects bad
 * input) with JavaScript disabled; the client mirrors the messages inline.
 */
export async function sendContact(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = field(formData, "name");
  const email = field(formData, "email");
  const organisation = field(formData, "organisation");
  const phone = field(formData, "phone");
  const topic = field(formData, "topic");
  const message = field(formData, "message");

  const errors: Record<string, string> = {};

  if (!name) errors.name = "Please tell us your name.";
  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;
  if (!organisation) errors.organisation = "Organisation name is required.";
  const phoneError = phone ? validatePhone(phone) : undefined;
  if (phoneError) errors.phone = phoneError;
  if (!topic || !CONTACT_TOPICS.includes(topic as (typeof CONTACT_TOPICS)[number]))
    errors.topic = "Choose what your enquiry is about.";
  if (message.length < 10)
    errors.message = "A sentence or two about your enquiry helps us route it.";

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Please correct the highlighted fields and try again.",
      errors,
    };
  }

  await deliverSubmission({
    form: "contact",
    name,
    email,
    organisation,
    phone: phone || undefined,
    topic,
    message,
  });

  return {
    status: "success",
    message: `Thanks ${name.split(" ")[0]} — your enquiry is with our examination specialists. We reply to ${email} within one business day.`,
    errors: {},
  };
}
