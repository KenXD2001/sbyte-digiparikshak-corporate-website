"use client";

import { useActionState } from "react";
import {
  Building2,
  Mail,
  MessageSquare,
  UserRound,
} from "lucide-react";
import { sendContact } from "@/app/company/contact/actions";
import {
  CONTACT_TOPICS,
  INITIAL_CONTACT_STATE,
} from "@/app/company/contact/schema";
import { siteConfig } from "@/lib/site";
import {
  FormAlert,
  FormLiveStatus,
  FormSubmit,
  FormSuccess,
} from "@/components/ui/form-status";
import {
  FormField,
  fieldBorder,
  fieldControl,
} from "@/components/ui/form-field";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    sendContact,
    INITIAL_CONTACT_STATE,
  );

  if (state.status === "success") {
    return (
      <FormSuccess
        title="Enquiry received"
        message={state.message}
        aside={
          <>
            Need it sooner? Email{" "}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-semibold text-primary-700 hover:underline"
            >
              {siteConfig.contact.email}
            </a>{" "}
            or call{" "}
            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
              className="font-semibold text-primary-700 hover:underline"
            >
              {siteConfig.contact.phone}
            </a>
            .
          </>
        }
      />
    );
  }

  return (
    <form action={formAction} noValidate className="space-y-8">
      <FormLiveStatus message={state.message} />

      {state.status === "error" && <FormAlert message={state.message} />}

      {/* Who */}
      <fieldset className="space-y-5">
        <legend className="flex items-center gap-2 text-base font-semibold text-strong">
          <UserRound aria-hidden className="h-4.5 w-4.5 text-primary-600" />
          About you
        </legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            label="Full name"
            htmlFor="name"
            error={state.errors.name}
            required
          >
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              aria-invalid={Boolean(state.errors.name)}
              aria-describedby={state.errors.name ? "name-error" : undefined}
              className={`${fieldControl} ${fieldBorder(state.errors.name)}`}
            />
          </FormField>

          <FormField
            label="Work email"
            htmlFor="email"
            error={state.errors.email}
            required
          >
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@organisation.com"
              aria-invalid={Boolean(state.errors.email)}
              aria-describedby={state.errors.email ? "email-error" : undefined}
              className={`${fieldControl} ${fieldBorder(state.errors.email)}`}
            />
          </FormField>

          <FormField
            label="Organisation"
            htmlFor="organisation"
            error={state.errors.organisation}
            required
          >
            <input
              id="organisation"
              name="organisation"
              type="text"
              autoComplete="organization"
              placeholder="e.g. National Board of Examinations"
              aria-invalid={Boolean(state.errors.organisation)}
              aria-describedby={
                state.errors.organisation ? "organisation-error" : undefined
              }
              className={`${fieldControl} ${fieldBorder(state.errors.organisation)}`}
            />
          </FormField>

          <FormField
            label="Phone"
            htmlFor="phone"
            error={state.errors.phone}
            hint="Optional — include it if you would rather we call."
          >
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 ..."
              aria-invalid={Boolean(state.errors.phone)}
              aria-describedby={state.errors.phone ? "phone-error" : undefined}
              className={`${fieldControl} ${fieldBorder(state.errors.phone)}`}
            />
          </FormField>
        </div>
      </fieldset>

      {/* What */}
      <fieldset className="space-y-5">
        <legend className="flex items-center gap-2 text-base font-semibold text-strong">
          <Building2 aria-hidden className="h-4.5 w-4.5 text-primary-600" />
          What is it about?
        </legend>

        <FormField
          label="Topic"
          htmlFor="topic"
          error={state.errors.topic}
          required
        >
          <select
            id="topic"
            name="topic"
            defaultValue=""
            aria-invalid={Boolean(state.errors.topic)}
            aria-describedby={state.errors.topic ? "topic-error" : undefined}
            className={`${fieldControl} ${fieldBorder(state.errors.topic)}`}
          >
            <option value="" disabled>
              Select a topic
            </option>
            {CONTACT_TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label="How can we help?"
          htmlFor="message"
          error={state.errors.message}
          required
          hint="A sentence or two — candidate volume, timelines, or the question itself."
        >
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Tell us what you are trying to solve."
            aria-invalid={Boolean(state.errors.message)}
            aria-describedby={
              state.errors.message ? "message-error" : undefined
            }
            className={`${fieldControl} resize-y ${fieldBorder(state.errors.message)}`}
          />
        </FormField>
      </fieldset>

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-1.5 text-xs text-muted-text">
          <Mail aria-hidden className="h-3.5 w-3.5" />
          Or email{" "}
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="font-medium text-primary-700 hover:underline"
          >
            {siteConfig.contact.email}
          </a>
        </p>
        <FormSubmit label="Send enquiry" pendingLabel="Sending…" pending={pending} />
      </div>

      <p className="flex items-center gap-1.5 text-xs text-faint">
        <MessageSquare aria-hidden className="h-3.5 w-3.5" />
        We reply within one business day. Your details are used only to respond
        to this enquiry.
      </p>
    </form>
  );
}
