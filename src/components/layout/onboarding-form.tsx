"use client";

import { useActionState } from "react";
import {
  Building2,
  Mail,
  Monitor,
  Phone,
  Users,
} from "lucide-react";
import { submitOnboarding } from "@/app/onboarding/actions";
import {
  INITIAL_ONBOARDING_STATE,
  ONBOARDING_EXAM_MODES,
  ONBOARDING_SECTORS,
  ONBOARDING_VOLUME_BANDS,
} from "@/app/onboarding/schema";
import { siteConfig } from "@/lib/site";
import {
  FormAlert,
  FormLiveStatus,
  FormSubmit,
  FormSuccess,
} from "@/components/ui/form-status";
import {
  FormField,
  GroupError,
  choiceChip,
  checkboxControl,
  fieldBorder,
  fieldControl,
} from "@/components/ui/form-field";

export function OnboardingForm() {
  const [state, formAction, pending] = useActionState(
    submitOnboarding,
    INITIAL_ONBOARDING_STATE,
  );

  if (state.status === "success") {
    return (
      <FormSuccess
        title="Enquiry received"
        message={state.message}
        aside={
          <>
            Need it sooner? Call{" "}
            <a
              href={`tel:${siteConfig.contact.phone.replace(/[^\d+]/g, "")}`}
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

      {/* Organisation */}
      <fieldset className="space-y-5">
        <legend className="flex items-center gap-2 text-base font-semibold text-strong">
          <Building2 aria-hidden className="h-4.5 w-4.5 text-primary-600" />
          About your organisation
        </legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            label="Organisation name"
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
            label="Sector"
            htmlFor="sector"
            error={state.errors.sector}
            required
          >
            <select
              id="sector"
              name="sector"
              defaultValue=""
              aria-invalid={Boolean(state.errors.sector)}
              aria-describedby={state.errors.sector ? "sector-error" : undefined}
              className={`${fieldControl} ${fieldBorder(state.errors.sector)}`}
            >
              <option value="" disabled>
                Select a sector
              </option>
              {ONBOARDING_SECTORS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </FormField>
        </div>
      </fieldset>

      {/* Contact */}
      <fieldset className="space-y-5">
        <legend className="flex items-center gap-2 text-base font-semibold text-strong">
          <Users aria-hidden className="h-4.5 w-4.5 text-primary-600" />
          Who should we contact?
        </legend>

        <div className="grid gap-5 sm:grid-cols-3">
          <FormField
            label="Full name"
            htmlFor="contactName"
            error={state.errors.contactName}
            required
          >
            <input
              id="contactName"
              name="contactName"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              aria-invalid={Boolean(state.errors.contactName)}
              aria-describedby={
                state.errors.contactName ? "contactName-error" : undefined
              }
              className={`${fieldControl} ${fieldBorder(state.errors.contactName)}`}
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
            label="Phone"
            htmlFor="phone"
            error={state.errors.phone}
            required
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

      {/* Examination */}
      <fieldset className="space-y-5">
        <legend className="flex items-center gap-2 text-base font-semibold text-strong">
          <Monitor aria-hidden className="h-4.5 w-4.5 text-primary-600" />
          The examination
        </legend>

        <div>
          <p id="modes-label" className="text-sm font-medium text-strong">
            Delivery modes{" "}
            <span className="font-normal text-muted-text">
              (select all that apply)
            </span>
          </p>
          <div
            role="group"
            aria-labelledby="modes-label"
            aria-describedby={
              state.errors.modes ? "modes-error" : undefined
            }
            className="mt-3 flex flex-wrap gap-3"
          >
            {ONBOARDING_EXAM_MODES.map((mode) => (
              <label key={mode} className={choiceChip}>
                <input
                  type="checkbox"
                  name="modes"
                  value={mode}
                  className={checkboxControl}
                />
                {mode} exams
              </label>
            ))}
          </div>
          <GroupError id="modes-error" error={state.errors.modes} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            label="Approximate candidate volume"
            htmlFor="volume"
            error={state.errors.volume}
            required
          >
            <select
              id="volume"
              name="volume"
              defaultValue=""
              aria-invalid={Boolean(state.errors.volume)}
              aria-describedby={state.errors.volume ? "volume-error" : undefined}
              className={`${fieldControl} ${fieldBorder(state.errors.volume)}`}
            >
              <option value="" disabled>
                Select a range
              </option>
              {ONBOARDING_VOLUME_BANDS.map((band) => (
                <option key={band} value={band}>
                  {band}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            label="Planned exam timeline"
            htmlFor="timeline"
            error={state.errors.timeline}
            required
            hint="Month, quarter or exact date — whichever you know."
          >
            <input
              id="timeline"
              name="timeline"
              type="text"
              placeholder="e.g. March 2027"
              aria-invalid={Boolean(state.errors.timeline)}
              aria-describedby={
                state.errors.timeline ? "timeline-error" : undefined
              }
              className={`${fieldControl} ${fieldBorder(state.errors.timeline)}`}
            />
          </FormField>
        </div>

        <FormField
          label="Anything else we should know?"
          htmlFor="message"
          hint="Optional — special requirements, integrations, compliance needs."
        >
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Tell us about the examination, your candidate base, or any constraints."
            className={`${fieldControl} resize-y border-line`}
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
        <FormSubmit
          label="Submit enquiry"
          pendingLabel="Sending…"
          pending={pending}
        />
      </div>

      <p className="flex items-center gap-1.5 text-xs text-faint">
        <Phone aria-hidden className="h-3.5 w-3.5" />
        We reply within one business day. Your details are used only to respond
        to this enquiry.
      </p>
    </form>
  );
}
