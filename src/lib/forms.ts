/**
 * Server-side form helpers shared by every public form (demo request, client
 * onboarding, contact, newsletter).
 *
 * Keeping validation in one place means the three forms cannot drift apart —
 * the same address is accepted everywhere, and client-side messages mirror the
 * server ones exactly.
 */

/** Trims FormData values and drops anything that is not a string. */
export function field(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function validateEmail(value: string): string | undefined {
  if (!value) return "A work email address is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value))
    return "Please enter a valid email address.";
  return undefined;
}

/**
 * Phone validation. Loose on purpose: international formats vary wildly, so we
 * only require a plausible number of digits.
 */
export function validatePhone(value: string): string | undefined {
  if (!value) return "A contact number is required.";
  if (value.replace(/\D/g, "").length < 7)
    return "Please enter a valid contact number.";
  return undefined;
}

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
