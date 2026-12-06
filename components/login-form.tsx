"use client";

import { useActionState } from "react";
import { login } from "@/app/actions";

export function LoginForm({ configured }: { configured: boolean }) {
  const [state, action, pending] = useActionState(login, { error: "" });

  return (
    <form action={action} className="inquiry login-form">
      <label className="field" htmlFor="email">
        <span className="label-row">
          <span>Email</span>
          <span className="req">Required</span>
        </span>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          disabled={!configured}
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "login-error" : "login-hint"}
        />
      </label>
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
          aria-describedby={state.error ? "login-error" : "login-hint"}
        />
        <span className="hint" id="login-hint">
          {configured
            ? "This desk is private. The public site does not link here."
            : "Set ADMIN_EMAIL and ADMIN_PASSWORD in the environment before signing in."}
        </span>
        {state.error ? (
          <span className="field-error" id="login-error" role="alert">
            {state.error}
          </span>
        ) : null}
      </label>
      <button type="submit" className="btn btn-signal" disabled={pending || !configured}>
        {pending ? "Checking…" : "Log in"}
      </button>
    </form>
  );
}
