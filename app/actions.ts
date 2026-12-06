"use server";

import { cookies } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  ADMIN_COOKIE,
  adminCredentials,
  createSessionToken,
  passwordsMatch,
  sessionIsValid,
  sessionMaxAge,
} from "@/lib/auth";
import { clean, validateBrand, validateCreator, type SubmitState } from "@/lib/inquiry";
import { insertBrand, insertCreator, updateBrand, updateCreator } from "@/lib/outreach";
import type { SaveState } from "@/lib/save-state";

const successMessage =
  "Your note is stored. We will reply at the email you entered. This form does not send a confirmation email.";

const saveError = "We could not store that note. Try again in a moment.";

async function signedIn() {
  await connection();
  const credentials = adminCredentials();
  if (!credentials) return false;
  const jar = await cookies();
  return sessionIsValid(jar.get(ADMIN_COOKIE)?.value, credentials.email, credentials.password);
}

function honeypotFilled(formData: FormData) {
  return clean(String(formData.get("company_website") ?? "")) !== "";
}

export async function submitBrand(
  _previous: SubmitState,
  formData: FormData,
): Promise<SubmitState> {
  if (honeypotFilled(formData)) {
    return { status: "success", message: successMessage, errors: {} };
  }

  const result = validateBrand({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    company: String(formData.get("company") ?? ""),
    budget: String(formData.get("budget") ?? ""),
    goals: String(formData.get("goals") ?? ""),
    source: String(formData.get("source") ?? ""),
  });

  if (!result.ok) {
    return {
      status: "error",
      message: "Check the fields below and submit again.",
      errors: result.errors,
    };
  }

  try {
    await insertBrand(result.value);
  } catch {
    return { status: "error", message: saveError, errors: {} };
  }

  return { status: "success", message: successMessage, errors: {} };
}

export async function submitCreator(
  _previous: SubmitState,
  formData: FormData,
): Promise<SubmitState> {
  if (honeypotFilled(formData)) {
    return { status: "success", message: successMessage, errors: {} };
  }

  const result = validateCreator({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    platform: String(formData.get("platform") ?? ""),
    audienceSize: String(formData.get("audienceSize") ?? ""),
    topics: String(formData.get("topics") ?? ""),
    profileUrl: String(formData.get("profileUrl") ?? ""),
    source: String(formData.get("source") ?? ""),
  });

  if (!result.ok) {
    return {
      status: "error",
      message: "Check the fields below and submit again.",
      errors: result.errors,
    };
  }

  try {
    await insertCreator(result.value);
  } catch {
    return { status: "error", message: saveError, errors: {} };
  }

  return { status: "success", message: successMessage, errors: {} };
}

export async function submitInquiry(
  previous: SubmitState,
  formData: FormData,
): Promise<SubmitState> {
  const kind = String(formData.get("kind") ?? "");
  if (kind === "creator") return submitCreator(previous, formData);
  if (kind === "brand") return submitBrand(previous, formData);
  return {
    status: "error",
    message: "Check the fields below and submit again.",
    errors: { kind: "Choose brand or creator." },
  };
}

function recordId(value: string) {
  return /^[A-Za-z0-9_-]{1,80}$/.test(value);
}

async function saveRecord(
  formData: FormData,
  update: (id: string, status: string, notes: string, lastContacted: string) => Promise<boolean>,
): Promise<SaveState> {
  if (!(await signedIn())) {
    return { status: "error", message: "Sign in required." };
  }

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  const notes = clean(String(formData.get("notes") ?? ""));
  const lastContacted = String(formData.get("lastContacted") ?? "").trim();

  if (!recordId(id)) return { status: "error", message: "That row could not be updated." };
  if (notes.length > 20000) return { status: "error", message: "Shorten the note." };

  try {
    const saved = await update(id, status, notes, lastContacted);
    if (!saved) return { status: "error", message: "That row could not be updated." };
  } catch {
    return { status: "error", message: "The change could not be saved." };
  }

  revalidatePath("/admin");
  return { status: "saved", message: "Saved." };
}

export async function saveBrand(
  _previous: SaveState,
  formData: FormData,
): Promise<SaveState> {
  return saveRecord(formData, updateBrand);
}

export async function saveCreator(
  _previous: SaveState,
  formData: FormData,
): Promise<SaveState> {
  return saveRecord(formData, updateCreator);
}

export async function login(
  _previous: { error: string },
  formData: FormData,
): Promise<{ error: string }> {
  const credentials = adminCredentials();
  if (!credentials) {
    return { error: "ADMIN_EMAIL and ADMIN_PASSWORD are not set on the server." };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const emailOk = passwordsMatch(email, credentials.email);
  const passwordOk = passwordsMatch(password, credentials.password);
  if (!emailOk || !passwordOk) {
    return { error: "That email or password is not recognized." };
  }

  await connection();
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, createSessionToken(credentials.email, credentials.password), {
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
