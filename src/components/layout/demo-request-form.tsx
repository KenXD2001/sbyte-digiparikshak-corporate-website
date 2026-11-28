"use client";

import { useActionState } from "react";
import {
  CalendarClock,
  Mail,
  MonitorPlay,
  UserRound,
} from "lucide-react";
import { requestDemo } from "@/app/request-demo/actions";
import {
  DEMO_INTERESTS,
  DEMO_ORG_TYPES,
  DEMO_SESSIONS,
  INITIAL_DEMO_STATE,
} from "@/app/request-demo/schema";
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

export function DemoRequestForm() {
  const [state, formAction, pending] = useActionState(
    requestDemo,
    INITIAL_DEMO_STATE,
  );

  if (state.status === "success") {
    return (
      <FormSuccess
        title="Demo request received"
        message={state.message}
        aside={
          <>
            Need it sooner? Email{" "}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-semibold text-primary-700 hover:underline"
            >
              {siteConfig.contact.email}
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
            htmlFor="fullName"
            error={state.errors.fullName}
            required
          >
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              aria-invalid={Boolean(state.errors.fullName)}
              aria-describedby={
                state.errors.fullName ? "fullName-error" : undefined
              }
              className={`${fieldControl} ${fieldBorder(state.errors.fullName)}`}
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
              placeholder="e.g. State Public Service Commission"
              aria-invalid={Boolean(state.errors.organisation)}
              aria-describedby={
                state.errors.organisation ? "organisation-error" : undefined
              }
              className={`${fieldControl} ${fieldBorder(state.errors.organisation)}`}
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
            hint="Optional — but it speeds things up."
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

        <FormField
          label="Type of organisation"
          htmlFor="orgType"
          error={state.errors.orgType}
          required
        >
          <select
            id="orgType"
            name="orgType"
            defaultValue=""
            aria-invalid={Boolean(state.errors.orgType)}
            aria-describedby={state.errors.orgType ? "orgType-error" : undefined}
            className={`${fieldControl} ${fieldBorder(state.errors.orgType)}`}
          >
            <option value="" disabled>
              Select one
            </option>
            {DEMO_ORG_TYPES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FormField>
      </fieldset>

      {/* What */}
      <fieldset className="space-y-5">
        <legend className="flex items-center gap-2 text-base font-semibold text-strong">
          <MonitorPlay aria-hidden className="h-4.5 w-4.5 text-primary-600" />
          What would you like to see?
        </legend>

        <div>
          <p
            id="interests-label"
            className="text-sm font-medium text-strong"
          >
            Modules of interest{" "}
            <span className="font-normal text-muted-text">
              (select all that apply)
            </span>
          </p>
          <div
            role="group"
            aria-labelledby="interests-label"
            aria-describedby={
              state.errors.interests ? "interests-error" : undefined
            }
            className="mt-3 flex flex-wrap gap-3"
          >
            {DEMO_INTERESTS.map((interest) => (
              <label key={interest.value} className={choiceChip}>
                <input
                  type="checkbox"
                  name="interests"
                  value={interest.value}
                  className={checkboxControl}
                />
                {interest.label}
              </label>
            ))}
          </div>
          <GroupError id="interests-error" error={state.errors.interests} />
        </div>

        <FormField
          label="Anything specific you'd like us to cover?"
          htmlFor="message"
          hint="Optional — a current exam, a scale problem, a compliance requirement."
        >
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Tell us what you're trying to solve."
            className={`${fieldControl} resize-y border-line`}
          />
        </FormField>
      </fieldset>

      {/* When */}
      <fieldset className="space-y-5">
        <legend className="flex items-center gap-2 text-base font-semibold text-strong">
          <CalendarClock aria-hidden className="h-4.5 w-4.5 text-primary-600" />
          When suits you?
        </legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            label="Preferred date"
            htmlFor="preferredDate"
            error={state.errors.preferredDate}
            required
          >
            <input
              id="preferredDate"
              name="preferredDate"
              type="date"
              aria-invalid={Boolean(state.errors.preferredDate)}
              aria-describedby={
                state.errors.preferredDate ? "preferredDate-error" : undefined
              }
              className={`${fieldControl} ${fieldBorder(state.errors.preferredDate)}`}
            />
          </FormField>

          <FormField
            label="Preferred time slot"
            htmlFor="session"
            error={state.errors.session}
            required
          >
            <select
              id="session"
              name="session"
              defaultValue=""
              aria-invalid={Boolean(state.errors.session)}
              aria-describedby={state.errors.session ? "session-error" : undefined}
              className={`${fieldControl} ${fieldBorder(state.errors.session)}`}
            >
              <option value="" disabled>
                Select a slot
              </option>
              {DEMO_SESSIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </FormField>
        </div>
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
          label="Request my demo"
          pendingLabel="Sending…"
          pending={pending}
        />
      </div>

      <p className="text-xs text-faint">
        Your details are used only to arrange this demo.
      </p>
    </form>
  );
}
