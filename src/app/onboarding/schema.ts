/** Shared constants for the client onboarding form. */

export const ONBOARDING_SECTORS = [
  "Schools",
  "Colleges & Universities",
  "Coaching & Training Institutes",
  "Recruitment & Campus Hiring",
  "Employee Training & Certification",
  "Skill & Licensing Assessment",
  "Government / Public Sector",
  "Corporate / Enterprise",
  "Other",
] as const;

export const ONBOARDING_EXAM_MODES = [
  "Online",
  "Offline",
  "Hybrid",
] as const;

export const ONBOARDING_VOLUME_BANDS = [
  "Under 500 candidates",
  "500 – 5,000 candidates",
  "5,000 – 25,000 candidates",
  "25,000 – 100,000 candidates",
  "Over 100,000 candidates",
  "Not sure yet",
] as const;

export type OnboardingState = {
  status: "idle" | "success" | "error";
  message: string;
  /** Field name → error message. */
  errors: Record<string, string>;
};

export const INITIAL_ONBOARDING_STATE: OnboardingState = {
  status: "idle",
  message: "",
  errors: {},
};
