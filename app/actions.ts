"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  createSessionToken,
  passwordsMatch,
  sessionMaxAge,
} from "@/lib/auth";
import { validateInquiry, type SubmitState } from "@/lib/inquiry";
import { addLead } from "@/lib/leads";

const successMessage =
  "Your note is stored. We will reply at the email you entered. This form does not send a confirmation email.";

export async function submitLead(
  _previous: SubmitState,
  formData: FormData,
): Promise<SubmitState> {
  const honeypot = String(formData.get("company_website") ?? "").trim();
  if (honeypot) {
    return { status: "success", message: successMessage, errors: {} };
  }

  const result = validateInquiry({
    kind: String(formData.get("kind") ?? ""),
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    company: String(formData.get("company") ?? ""),
    budget: String(formData.get("budget") ?? ""),
    platform: formData
      .getAll("platform")
      .map((value) => String(value))
      .join(", "),
    audienceSize: String(formData.get("audienceSize") ?? ""),
    niche: String(formData.get("niche") ?? ""),
    goals: String(formData.get("goals") ?? ""),
    topics: String(formData.get("topics") ?? ""),
    profileLink: String(formData.get("profileLink") ?? ""),
  });

  if (!result.ok) {
    return {
      status: "error",
      message: "Check the fields below and submit again.",
      errors: result.errors,
    };
  }

  try {
    await addLead(result.value);
  } catch (error) {
    if (error instanceof Error && error.message === "DUPLICATE") {
      return {
        status: "error",
        message: "We already stored a note from this email in the last minute.",
        errors: {},
      };
    }
    return {
      status: "error",
      message: "We could not store that note. Try again in a moment.",
      errors: {},
    };
  }

  return { status: "success", message: successMessage, errors: {} };
}

export async function login(
  _previous: { error: string },
  formData: FormData,
): Promise<{ error: string }> {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    return { error: "ADMIN_PASSWORD is not set on the server." };
  }

  const password = String(formData.get("password") ?? "");
  if (!passwordsMatch(password, expected)) {
    return { error: "That password is not recognized." };
  }

  const jar = await cookies();
  jar.set(ADMIN_COOKIE, createSessionToken(expected), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: sessionMaxAge,
  });
  redirect("/admin");
}

export async function logout() {
  const jar = await cookies();
  jar.delete(ADMIN_COOKIE);
  redirect("/admin");
}
