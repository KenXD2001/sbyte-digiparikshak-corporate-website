"use server";

export type FormState = { ok: boolean; message: string; errors: Record<string, string> };

const empty: FormState = { ok: false, message: "", errors: {} };

function clean(v: FormDataEntryValue | null, max = 1000) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^[+()\-.\s\d]{7,20}$/;

/** Shared validation + delivery for all public forms. Submissions POST to
 *  FORM_ENDPOINT_URL when configured, otherwise they are logged server-side
 *  (never silently dropped). Works with JavaScript disabled. */
async function handle(spec: "demo" | "contact", fd: FormData): Promise<FormState> {
  if (clean(fd.get("website"))) return { ...empty, ok: true, message: "Thank you." }; // honeypot

  const name = clean(fd.get("name"), 80);
  const org = clean(fd.get("organisation"), 120);
  const email = clean(fd.get("email"), 120);
  const phone = clean(fd.get("phone"), 40);
  const topic = clean(fd.get("topic"), 120);
  const message = clean(fd.get("message"), 2000);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your full name.";
  if (spec === "demo" && org.length < 2) errors.organisation = "Please tell us your organisation.";
  if (!emailRe.test(email)) errors.email = "Please enter a valid email address.";
  if (phone && !phoneRe.test(phone)) errors.phone = "Please enter a valid phone number, or leave it blank.";
  if (spec === "contact" && message.length < 10) errors.message = "Please add a few lines about your enquiry (at least 10 characters).";

  if (Object.keys(errors).length) {
    return { ok: false, message: "Please correct the highlighted fields and try again.", errors };
  }

  const payload = { type: spec, name, organisation: org, email, phone, topic, message, receivedAt: new Date().toISOString() };
  const endpoint = process.env.FORM_ENDPOINT_URL;
  try {
    if (endpoint) {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`endpoint ${res.status}`);
    } else {
      console.info("[form:logged-only]", JSON.stringify(payload));
    }
  } catch (err) {
    console.error("[form delivery failed]", err);
    return { ok: false, message: "We could not send your request just now. Please email info@digiparikshak.com or call +91 7488051388.", errors: {} };
  }

  return {
    ok: true,
    message:
      spec === "demo"
        ? "Thank you — your demo request has been received. Our examination specialists will confirm a slot by email."
        : "Thank you — your enquiry has been received. We will reply shortly.",
    errors: {},
  };
}

export async function submitDemo(_: FormState, fd: FormData): Promise<FormState> {
  return handle("demo", fd);
}

export async function submitContact(_: FormState, fd: FormData): Promise<FormState> {
  return handle("contact", fd);
}
