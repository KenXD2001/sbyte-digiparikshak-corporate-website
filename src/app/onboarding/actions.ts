"use server";

import type { OnboardingState } from "./schema";
import {
  ONBOARDING_EXAM_MODES,
  ONBOARDING_SECTORS,
  ONBOARDING_VOLUME_BANDS,
} from "./schema";
import { field, validateEmail, validatePhone } from "@/lib/forms";
import { deliverSubmission } from "@/lib/form-delivery";

const ALLOWED_SECTORS = new Set<string>(ONBOARDING_SECTORS);
const ALLOWED_MODES = new Set<string>(ONBOARDING_EXAM_MODES);
const ALLOWED_VOLUMES = new Set<string>(ONBOARDING_VOLUME_BANDS);

/** Collects a repeated form field, trims it and keeps only known values. */
function checklist(formData: FormData, key: string): string[] {
  return formData
    .getAll(key)
    .filter((value): value is string => typeof value === "string")
    .map((value) => value.trim())
    .filter((value) => value.length > 0);
}

/**
 * Handles a client onboarding enquiry.
 *
 * Validation runs on the server (the form works without JavaScript) and every
 * controlled field is checked against its allow-list before delivery.
 */
export async function submitOnboarding(
  _prevState: OnboardingState,
  formData: FormData,
): Promise<OnboardingState> {
  const organisation = field(formData, "organisation");
  const contactName = field(formData, "contactName");
  const email = field(formData, "email");
  const phone = field(formData, "phone");
  const sector = field(formData, "sector");
  const volume = field(formData, "volume");
  const timeline = field(formData, "timeline");
  const message = field(formData, "message");
  const modes = checklist(formData, "modes").filter((value) =>
    ALLOWED_MODES.has(value),
  );

  const errors: Record<string, string> = {};

  if (!organisation) errors.organisation = "Organisation name is required.";
  if (!contactName) errors.contactName = "Please tell us who to contact.";
  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;
  const phoneError = validatePhone(phone);
  if (phoneError) errors.phone = phoneError;
  if (!sector || !ALLOWED_SECTORS.has(sector))
    errors.sector = "Please choose the sector you operate in.";
  if (modes.length === 0)
    errors.modes = "Select at least one examination delivery mode.";
  if (!volume || !ALLOWED_VOLUMES.has(volume))
    errors.volume = "An approximate candidate volume helps us plan.";
  if (!timeline) errors.timeline = "Let us know when you plan to run the exam.";

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Please correct the highlighted fields and try again.",
      errors,
    };
  }

  await deliverSubmission({
    form: "onboarding",
    organisation,
    contactName,
    email,
    phone,
    sector,
    modes,
    volume,
    timeline,
    message: message || undefined,
  });

  return {
    status: "success",
    message: `Thanks ${contactName.split(" ")[0]} — we've received your enquiry. Our onboarding team will reach out to ${email} within one business day.`,
    errors: {},
  };
}
