import { isAudienceSize, isBudgetRange, isPlatform } from "@/lib/options";
import type { BrandDraft, CreatorDraft } from "@/lib/outreach";

export type Audience = "brand" | "creator";
export type AudienceMode = Audience | "unset";

export type FieldName =
  | "kind"
  | "name"
  | "email"
  | "company"
  | "budget"
  | "goals"
  | "platform"
  | "audienceSize"
  | "topics"
  | "profileUrl";

export type FieldErrors = Partial<Record<FieldName, string>>;

export type SubmitState = {
  status: "idle" | "success" | "error";
  message: string;
  errors: FieldErrors;
};

export const idleSubmitState: SubmitState = {
  status: "idle",
  message: "",
  errors: {},
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SOURCES = new Set(["/", "/brands", "/creators"]);

export function audienceMode(value: string | undefined): AudienceMode {
  if (value === "brand" || value === "creator") return value;
  return "unset";
}

export function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function clean(value: string) {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim();
}

export function sourceFromForm(value: string) {
  const source = clean(value);
  return SOURCES.has(source) ? source : "unknown";
}

function nameError(name: string) {
  if (name.length < 2) return "Enter your name.";
  if (name.length > 120) return "Use a shorter name.";
  return undefined;
}

function emailError(email: string) {
  if (!EMAIL.test(email) || email.length > 200) return "Enter a valid email address.";
  return undefined;
}

export function validateBrand(input: {
  name: string;
  email: string;
  company: string;
  budget: string;
  goals: string;
  source: string;
}): { ok: true; value: BrandDraft } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const name = clean(input.name);
  const email = clean(input.email);
  const company = clean(input.company);
  const budget = clean(input.budget);
  const goals = clean(input.goals);

  const nameMessage = nameError(name);
  if (nameMessage) errors.name = nameMessage;
  const emailMessage = emailError(email);
  if (emailMessage) errors.email = emailMessage;
  if (company.length < 2) errors.company = "Enter the company name.";
  else if (company.length > 160) errors.company = "Use a shorter company name.";
  if (!isBudgetRange(budget)) errors.budget = "Choose a budget range.";
  if (goals.length < 10) errors.goals = "Tell us what you want, in a sentence or two.";
  else if (goals.length > 4000) errors.goals = "Shorten this to under 4,000 characters.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    value: {
      name,
      email,
      company,
      budget,
      goals,
      source: sourceFromForm(input.source),
    },
  };
}

export function validateCreator(input: {
  name: string;
  email: string;
  platform: string;
  audienceSize: string;
  topics: string;
  profileUrl: string;
  source: string;
}): { ok: true; value: CreatorDraft } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const name = clean(input.name);
  const email = clean(input.email);
  const platform = clean(input.platform);
  const audienceSize = clean(input.audienceSize);
  const topics = clean(input.topics);
  const profileUrl = clean(input.profileUrl);

  const nameMessage = nameError(name);
  if (nameMessage) errors.name = nameMessage;
  const emailMessage = emailError(email);
  if (emailMessage) errors.email = emailMessage;
  if (!isPlatform(platform)) errors.platform = "Choose a platform.";
  if (!isAudienceSize(audienceSize)) errors.audienceSize = "Choose an audience size.";
  if (topics.length < 2) errors.topics = "Enter the subjects you can teach.";
  else if (topics.length > 2000) errors.topics = "Shorten this to under 2,000 characters.";
  if (profileUrl) {
    try {
      const url = new URL(profileUrl);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        errors.profileUrl = "Enter a profile link starting with http:// or https://.";
      } else if (profileUrl.length > 500) {
        errors.profileUrl = "Use a shorter profile link.";
      }
    } catch {
      errors.profileUrl = "Enter a profile link starting with http:// or https://.";
    }
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    value: {
      name,
      email,
      platform,
      audienceSize,
      topics,
      profileUrl,
      source: sourceFromForm(input.source),
    },
  };
}
