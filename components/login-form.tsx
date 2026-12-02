"use client";

import { useActionState } from "react";
import { login } from "@/app/actions";

export function LoginForm({ configured }: { configured: boolean }) {
  const [state, action, pending] = useActionState(login, { error: "" });

  return (
    <form action={action} className="inquiry login-form">
      <label className="field" htmlFor="password">
        <span className="label-row">
          <span>Password</span>
          <span className="req">Required</span>
        </span>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          disabled={!configured}
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "password-error" : "password-hint"}
        />
        <span className="hint" id="password-hint">
          {configured
            ? "This page lists inquiries stored on this server."
            : "Set ADMIN_PASSWORD in the environment. The README lists the development default."}
        </span>
        {state.error ? (
          <span className="field-error" id="password-error" role="alert">
            {state.error}
          </span>
        ) : null}
      </label>
      <button type="submit" className="btn btn-signal" disabled={pending || !configured}>
        {pending ? "Checking…" : "Enter"}
      </button>
    </form>
  );
}
