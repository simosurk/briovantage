"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useState, type ReactNode } from "react";
import { submitLead } from "@/app/actions";
import { idleSubmitState, type Audience, type FieldName } from "@/lib/inquiry";
import { AUDIENCE_SIZES, BUDGET_RANGES, PLATFORMS } from "@/lib/options";

const fieldOrder: FieldName[] = [
  "name",
  "email",
  "company",
  "budget",
  "platform",
  "audienceSize",
  "topics",
  "profileLink",
  "goals",
];

export function LeadForm({ audience }: { audience: Audience }) {
  const [nonce, setNonce] = useState(0);
  return (
    <LeadFormFields
      key={nonce}
      audience={audience}
      onAnother={() => setNonce((value) => value + 1)}
    />
  );
}

function LeadFormFields({
  audience,
  onAnother,
}: {
  audience: Audience;
  onAnother: () => void;
}) {
  const [state, formAction, pending] = useActionState(submitLead, idleSubmitState);
  const errorSummaryId = useId();

  useEffect(() => {
    const key = fieldOrder.find((name) => state.errors[name]);
    if (!key) return;
    document.getElementById(key)?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="success" role="status">
        <p className="success-title">Received.</p>
        <p>{state.message}</p>
        <button type="button" className="btn btn-ink" onClick={onAnother}>
          Write another note
        </button>
      </div>
    );
  }

  const submitLabel = audience === "brand" ? "Book a call" : "Apply to the network";

  return (
    <form action={formAction} className="inquiry" noValidate aria-busy={pending}>
      <div className="hp" aria-hidden="true">
        <label>
          Company website
          <input name="company_website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <input type="hidden" name="kind" value={audience} />

      <Field
        id="name"
        label="Name"
        required
        error={state.errors.name}
        hint="The name we should use when we reply."
      >
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          maxLength={120}
          aria-invalid={state.errors.name ? true : undefined}
          aria-describedby={state.errors.name ? "name-error" : "name-hint"}
        />
      </Field>

      <Field id="email" label="Email" required error={state.errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={200}
          aria-invalid={state.errors.email ? true : undefined}
          aria-describedby={state.errors.email ? "email-error" : undefined}
        />
      </Field>

      {audience === "brand" ? (
        <fieldset className="mode-fields">
          <legend>Brand details</legend>
          <Field id="company" label="Company" required error={state.errors.company}>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              required
              minLength={2}
              maxLength={160}
              aria-invalid={state.errors.company ? true : undefined}
              aria-describedby={state.errors.company ? "company-error" : undefined}
            />
          </Field>
          <Field
            id="budget"
            label="Budget range"
            required
            error={state.errors.budget}
            hint="This range is orientation for the first conversation. The budget is scoped after discovery."
          >
            <select
              id="budget"
              name="budget"
              required
              defaultValue=""
              aria-invalid={state.errors.budget ? true : undefined}
              aria-describedby={state.errors.budget ? "budget-error" : "budget-hint"}
            >
              <option value="" disabled>
                Select a range
              </option>
              {BUDGET_RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </Field>
          <Field
            id="goals"
            label="Goals"
            required
            error={state.errors.goals}
            hint="The product, who has to understand it, and what a useful next step would be."
          >
            <textarea
              id="goals"
              name="goals"
              required
              minLength={10}
              maxLength={4000}
              rows={5}
              aria-invalid={state.errors.goals ? true : undefined}
              aria-describedby={state.errors.goals ? "goals-error" : "goals-hint"}
            />
          </Field>
        </fieldset>
      ) : (
        <fieldset className="mode-fields">
          <legend>Creator details</legend>
          <Field id="platform" label="Main platform" required error={state.errors.platform}>
            <select
              id="platform"
              name="platform"
              required
              defaultValue=""
              aria-invalid={state.errors.platform ? true : undefined}
              aria-describedby={state.errors.platform ? "platform-error" : undefined}
            >
              <option value="" disabled>
                Select a platform
              </option>
              {PLATFORMS.map((platform) => (
                <option key={platform} value={platform}>
                  {platform}
                </option>
              ))}
            </select>
          </Field>
          <Field
            id="audienceSize"
            label="Audience size"
            required
            error={state.errors.audienceSize}
            hint="A range is enough. It is not a qualification by itself."
          >
            <select
              id="audienceSize"
              name="audienceSize"
              required
              defaultValue=""
              aria-invalid={state.errors.audienceSize ? true : undefined}
              aria-describedby={
                state.errors.audienceSize ? "audienceSize-error" : "audienceSize-hint"
              }
            >
              <option value="" disabled>
                Select a range
              </option>
              {AUDIENCE_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </Field>
          <Field
            id="topics"
            label="Topics"
            required
            error={state.errors.topics}
            hint="The subjects you already explain in public."
          >
            <textarea
              id="topics"
              name="topics"
              required
              minLength={10}
              maxLength={4000}
              rows={5}
              aria-invalid={state.errors.topics ? true : undefined}
              aria-describedby={state.errors.topics ? "topics-error" : "topics-hint"}
            />
          </Field>
          <Field
            id="profileLink"
            label="Profile link"
            required
            error={state.errors.profileLink}
            hint="A link to the channel, profile, or newsletter we should read."
          >
            <input
              id="profileLink"
              name="profileLink"
              type="url"
              inputMode="url"
              autoComplete="url"
              required
              maxLength={300}
              placeholder="https://"
              aria-invalid={state.errors.profileLink ? true : undefined}
              aria-describedby={
                state.errors.profileLink ? "profileLink-error" : "profileLink-hint"
              }
            />
          </Field>
        </fieldset>
      )}

      {state.status === "error" && state.message ? (
        <p className="field-error form-error" id={errorSummaryId} role="alert">
          {state.message}
        </p>
      ) : null}

      <p className="privacy" id="privacy-note">
        We store this note on the studio’s server so we can reply. We do not email it anywhere,
        and we do not add you to a mailing list. Do not include secrets or customer data.{" "}
        <Link href="/privacy" className="text-link">
          Privacy
        </Link>
      </p>

      <button type="submit" className="btn btn-signal" disabled={pending}>
        {pending ? "Submitting…" : submitLabel}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  required = false,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="field" htmlFor={id}>
      <span className="label-row">
        <span>{label}</span>
        <span className="req">{required ? "Required" : "Optional"}</span>
      </span>
      {children}
      {hint ? (
        <span className="hint" id={`${id}-hint`}>
          {hint}
        </span>
      ) : null}
      {error ? (
        <span className="field-error" id={`${id}-error`} role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
