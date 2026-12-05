"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useActionState, useEffect, useId, useState, type ReactNode } from "react";
import { submitLead } from "@/app/actions";
import {
  idleSubmitState,
  type Audience,
  type AudienceMode,
  type FieldName,
} from "@/lib/inquiry";
import { AUDIENCE_SIZES, BUDGET_RANGES, PLATFORMS } from "@/lib/options";

const fieldOrder: FieldName[] = [
  "kind",
  "name",
  "email",
  "company",
  "budget",
  "platform",
  "audienceSize",
  "niche",
  "goals",
];

export function LeadForm({ mode }: { mode: AudienceMode }) {
  const [nonce, setNonce] = useState(0);
  return (
    <LeadFormFields
      key={nonce}
      mode={mode}
      onAnother={() => setNonce((value) => value + 1)}
    />
  );
}

function LeadFormFields({
  mode,
  onAnother,
}: {
  mode: AudienceMode;
  onAnother: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [state, formAction, pending] = useActionState(submitLead, idleSubmitState);
  const [kind, setKind] = useState<Audience>(mode === "creator" ? "creator" : "brand");
  const [seenMode, setSeenMode] = useState(mode);
  const errorSummaryId = useId();

  if (seenMode !== mode) {
    setSeenMode(mode);
    if (mode === "brand" || mode === "creator") setKind(mode);
  }

  useEffect(() => {
    const key = fieldOrder.find((name) => state.errors[name]);
    if (!key) return;
    const elementId = key === "niche" ? "creator-niche" : key;
    document.getElementById(elementId)?.focus();
  }, [state]);

  function choose(next: Audience) {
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
      <div className="hp" aria-hidden="true">
        <label>
          Company website
          <input name="company_website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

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
        </fieldset>
      ) : (
        <fieldset className="mode-fields">
          <legend>Creator details</legend>
          <Field
            id="company"
            label="Company"
            error={state.errors.company}
            hint="Optional. Add one if you publish under a studio or newsletter name."
          >
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              maxLength={160}
              aria-invalid={state.errors.company ? true : undefined}
              aria-describedby={state.errors.company ? "company-error" : "company-hint"}
            />
          </Field>
          <fieldset
            className="field"
            id="platform"
            tabIndex={-1}
            aria-invalid={state.errors.platform ? true : undefined}
            aria-describedby={
              state.errors.platform ? "platform-hint platform-error" : "platform-hint"
            }
          >
            <legend className="label-row">
              <span>Platforms</span>
              <span className="req">Required</span>
            </legend>
            <div className="checks">
              {PLATFORMS.map((platform) => (
                <label key={platform}>
                  <input type="checkbox" name="platform" value={platform} />
                  {platform}
                </label>
              ))}
            </div>
            <span className="hint" id="platform-hint">
              Select every platform where you explain technology.
            </span>
            {state.errors.platform ? (
              <span className="field-error" id="platform-error" role="alert">
                {state.errors.platform}
              </span>
            ) : null}
          </fieldset>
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
            id="creator-niche"
            label="Niche"
            required
            error={state.errors.niche}
            hint="The technology subject you can teach."
          >
            <input
              id="creator-niche"
              name="niche"
              type="text"
              required
              minLength={2}
              maxLength={160}
              aria-invalid={state.errors.niche ? true : undefined}
              aria-describedby={state.errors.niche ? "creator-niche-error" : "creator-niche-hint"}
            />
          </Field>
        </fieldset>
      )}

      <Field
        id="goals"
        label="Goals"
        required
        error={state.errors.goals}
        hint={
          kind === "creator"
            ? "What a useful next step would be."
            : "What you sell, and what a useful next step would be."
        }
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
