"use server";

import type { DemoRequestState } from "./schema";
import { DEMO_INTERESTS, DEMO_ORG_TYPES, DEMO_SESSIONS } from "./schema";
import { field, validateEmail, validatePhone } from "@/lib/forms";
import { deliverSubmission } from "@/lib/form-delivery";

const ALLOWED_INTERESTS = new Set<string>(DEMO_INTERESTS.map((i) => i.value));
const ALLOWED_ORG_TYPES = new Set<string>(DEMO_ORG_TYPES);
const ALLOWED_SESSIONS = new Set<string>(DEMO_SESSIONS);

/** Collects a repeated form field, trims it and keeps only known values. */
function checklist(formData: FormData, key: string): string[] {
  return formData
    .getAll(key)
    .filter((value): value is string => typeof value === "string")
    .map((value) => value.trim())
    .filter((value) => value.length > 0);
}

/**
 * Handles a demo request.
 *
 * Runs entirely on the server so the form still works (and still rejects bad
 * input) with JavaScript disabled. Every controlled field is checked against
 * its allow-list before delivery, so a crafted submission cannot smuggle in an
 * arbitrary value.
 */
export async function requestDemo(
  _prevState: DemoRequestState,
  formData: FormData,
): Promise<DemoRequestState> {
  const fullName = field(formData, "fullName");
  const email = field(formData, "email");
  const organisation = field(formData, "organisation");
  const phone = field(formData, "phone");
  const orgType = field(formData, "orgType");
  const preferredDate = field(formData, "preferredDate");
  const session = field(formData, "session");
  const message = field(formData, "message");
  const interests = checklist(formData, "interests").filter((value) =>
    ALLOWED_INTERESTS.has(value),
  );

  const errors: Record<string, string> = {};

  if (!fullName) errors.fullName = "Please tell us your name.";
  if (!organisation) errors.organisation = "Organisation name is required.";
  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;
  // Optional field — only validated when it is filled in.
  const phoneError = phone ? validatePhone(phone) : undefined;
  if (phoneError) errors.phone = phoneError;
  if (!orgType || !ALLOWED_ORG_TYPES.has(orgType))
    errors.orgType = "Let us know the type of your organisation.";
  if (interests.length === 0)
    errors.interests = "Pick at least one area you'd like to see.";
  if (!preferredDate) errors.preferredDate = "Choose a preferred date.";
  if (!session || !ALLOWED_SESSIONS.has(session))
    errors.session = "Choose a time slot.";

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Please correct the highlighted fields and try again.",
      errors,
    };
  }

  await deliverSubmission({
    form: "request-demo",
    fullName,
    email,
    organisation,
    phone: phone || undefined,
    orgType,
    interests,
    preferredDate,
    session,
    message: message || undefined,
  });

  return {
    status: "success",
    message: `Thanks ${fullName.split(" ")[0]} — your demo request is in. We'll confirm a slot for ${preferredDate} by email to ${email} within one business day.`,
    errors: {},
  };
}
