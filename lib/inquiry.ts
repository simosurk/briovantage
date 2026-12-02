import {
  isAudienceSize,
  isBudgetRange,
  isPlatform,
} from "@/lib/options";

export type Audience = "brand" | "creator";
export type AudienceMode = Audience | "unset";

export type FieldName =
  | "kind"
  | "name"
  | "email"
  | "company"
  | "budget"
  | "platform"
  | "audienceSize"
  | "goals";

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

export type Lead = {
  id: string;
  createdAt: string;
  kind: Audience;
  name: string;
  email: string;
  company: string;
  budget: string;
  platform: string;
  audienceSize: string;
  goals: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function audienceMode(value: string | undefined): AudienceMode {
  if (value === "brand" || value === "creator") return value;
  return "unset";
}

export function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function clean(value: string) {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim();
}

export function validateInquiry(input: {
  kind: string;
  name: string;
  email: string;
  company: string;
  budget: string;
  platform: string;
  audienceSize: string;
  goals: string;
}): { ok: true; value: Omit<Lead, "id" | "createdAt"> } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const kind = input.kind === "brand" || input.kind === "creator" ? input.kind : "";
  const name = clean(input.name);
  const email = clean(input.email);
  const company = clean(input.company);
  const budget = clean(input.budget);
  const platform = clean(input.platform);
  const audienceSize = clean(input.audienceSize);
  const goals = clean(input.goals);

  if (!kind) errors.kind = "Choose brand or creator.";
  if (name.length < 2) errors.name = "Enter your name.";
  else if (name.length > 120) errors.name = "Use a shorter name.";

  if (!EMAIL.test(email) || email.length > 200) {
    errors.email = "Enter a valid email address.";
  }

  if (kind === "brand") {
    if (company.length < 2) errors.company = "Enter the company name.";
    else if (company.length > 160) errors.company = "Use a shorter company name.";
    if (!isBudgetRange(budget)) errors.budget = "Choose a budget range.";
  } else if (company.length > 160) {
    errors.company = "Use a shorter company name.";
  }

  if (kind === "creator") {
    if (!isPlatform(platform)) errors.platform = "Choose a platform.";
    if (!isAudienceSize(audienceSize)) errors.audienceSize = "Choose an audience size.";
  }

  if (goals.length < 10) errors.goals = "Tell us what you want, in a sentence or two.";
  else if (goals.length > 4000) errors.goals = "Shorten this to under 4,000 characters.";

  if (Object.keys(errors).length > 0 || !kind) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      kind,
      name,
      email,
      company,
      budget: kind === "brand" ? budget : "",
      platform: kind === "creator" ? platform : "",
      audienceSize: kind === "creator" ? audienceSize : "",
      goals,
    },
  };
}
