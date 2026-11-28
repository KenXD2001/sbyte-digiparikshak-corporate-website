/** Shared constants for the demo request form. */

export const DEMO_ORG_TYPES = [
  "Government / Public Sector",
  "School or School Network",
  "College or University",
  "Coaching or Training Institute",
  "Corporate / Enterprise HR",
  "Recruitment Agency",
  "Other",
] as const;

export const DEMO_INTERESTS = [
  { value: "Online Exams", label: "Online Exams" },
  { value: "Offline Exams", label: "Offline Exams" },
  { value: "Hybrid Exams", label: "Hybrid Exams" },
  { value: "Digi OMR", label: "Digi OMR" },
  { value: "Digi Dashboard", label: "Digi Dashboard" },
  { value: "Biometric Verification", label: "Biometric Verification" },
  { value: "AI Question Creation", label: "AI Question Creation" },
  { value: "Full Platform", label: "Full Platform" },
] as const;

export const DEMO_SESSIONS = [
  "Morning (9:00 – 12:00 IST)",
  "Afternoon (13:00 – 17:00 IST)",
  "Evening (17:00 – 20:00 IST)",
] as const;

export type DemoRequestState = {
  status: "idle" | "success" | "error";
  message: string;
  /** Field name → error message. */
  errors: Record<string, string>;
};

export const INITIAL_DEMO_STATE: DemoRequestState = {
  status: "idle",
  message: "",
  errors: {},
};
