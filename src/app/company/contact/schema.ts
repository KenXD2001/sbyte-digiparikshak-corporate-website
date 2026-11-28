/** Shared constants for the contact form. */

export const CONTACT_TOPICS = [
  "Request a demo",
  "Client onboarding",
  "Support for a running examination",
  "Partnership or reseller enquiry",
  "Careers",
  "Something else",
] as const;

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  /** Field name → error message. */
  errors: Record<string, string>;
};

export const INITIAL_CONTACT_STATE: ContactState = {
  status: "idle",
  message: "",
  errors: {},
};
