"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useActionState, useEffect, useId, useState, type ReactNode } from "react";
import { submitBrand, submitCreator, submitInquiry } from "@/app/actions";
import {
  idleSubmitState,
  type Audience,
  type FieldName,
} from "@/lib/inquiry";
import { AUDIENCE_SIZES, BUDGET_RANGES, PLATFORMS } from "@/lib/options";

const fieldOrder: FieldName[] = [
  "kind",
  "name",
  "email",
  "company",
  "budget",
  "goals",
  "platform",
  "audienceSize",
  "topics",
  "profileUrl",
];

export function LeadForm({
  initial,
  locked,
  source,
}: {
  initial: Audience;
  locked: boolean;
  source: string;
}) {
  const [nonce, setNonce] = useState(0);
  return (
    <LeadFormFields
      key={nonce}
      initial={initial}
      locked={locked}
      source={source}
      onAnother={() => setNonce((value) => value + 1)}
    />
  );
}

function LeadFormFields({
  initial,
  locked,
  source,
  onAnother,
}: {
  initial: Audience;
  locked: boolean;
  source: string;
  onAnother: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const action = locked ? (initial === "creator" ? submitCreator : submitBrand) : submitInquiry;
  const [state, formAction, pending] = useActionState(action, idleSubmitState);
  const [kind, setKind] = useState<Audience>(initial);
  const errorSummaryId = useId();

  useEffect(() => {
    const key = fieldOrder.find((name) => state.errors[name]);
    if (!key) return;
    document.getElementById(key)?.focus();
  }, [state]);

  function choose(next: Audience) {
    if (locked) return;
    setKind(next);
    const params = new URLSearchParams(window.location.search);
    if (params.get("audience") === next) return;
    params.set("audience", next);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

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

  return (
    <form action={formAction} className="inquiry" noValidate aria-busy={pending}>
      <input type="hidden" name="source" value={source} />
      <div className="hp" aria-hidden="true">
        <label>
          Company website
          <input name="company_website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      {locked ? null : (
        <fieldset className="choice-set">
          <legend>I am</legend>
          <div className="choice">
            <label>
              <input
                id="kind"
                type="radio"
                name="kind"
                value="brand"
                checked={kind === "brand"}
                onChange={() => choose("brand")}
              />
              I’m a brand
            </label>
            <label>
              <input
                type="radio"
                name="kind"
                value="creator"
                checked={kind === "creator"}
                onChange={() => choose("creator")}
              />
              I’m a creator
            </label>
          </div>
          {state.errors.kind ? (
            <p className="field-error" role="alert">
              {state.errors.kind}
            </p>
          ) : null}
        </fieldset>
      )}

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

      {kind === "brand" ? (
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
            hint="Orientation only. We scope the work after discovery."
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
            hint="What you sell, and what a useful next step would be."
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
          <Field id="platform" label="Platform" required error={state.errors.platform}>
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
            hint="A range is enough."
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
            hint="The technology subjects you can teach."
          >
            <textarea
              id="topics"
              name="topics"
              required
              minLength={2}
              maxLength={2000}
              rows={4}
              aria-invalid={state.errors.topics ? true : undefined}
              aria-describedby={state.errors.topics ? "topics-error" : "topics-hint"}
            />
          </Field>
          <Field
            id="profileUrl"
            label="Profile link"
            error={state.errors.profileUrl}
            hint="Optional. A link to your channel, newsletter, or profile."
          >
            <input
              id="profileUrl"
              name="profileUrl"
              type="url"
              inputMode="url"
              maxLength={500}
              placeholder="https://"
              aria-invalid={state.errors.profileUrl ? true : undefined}
              aria-describedby={state.errors.profileUrl ? "profileUrl-error" : "profileUrl-hint"}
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
        We store this note in the studio database so we can reply. We do not email it anywhere,
        and we do not add you to a mailing list. Do not include secrets or customer data.{" "}
        <Link href="/privacy" className="text-link">
          Privacy
        </Link>
      </p>

      <button type="submit" className="btn btn-signal" disabled={pending}>
        {pending ? "Sending…" : kind === "creator" ? "Join the network" : "Book a call"}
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
