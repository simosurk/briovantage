import { isAudienceSize, isBudgetRange, isPlatform } from "@/lib/options";

export type Audience = "brand" | "creator";

export type FieldName =
  | "kind"
  | "name"
  | "email"
  | "company"
  | "budget"
  | "platform"
  | "audienceSize"
  | "niche"
  | "goals"
  | "topics"
  | "profileLink";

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
  niche: string;
  goals: string;
  topics: string;
  profileLink: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isHttpUrl(value: string) {
  if (value.length < 8 || value.length > 300) return false;
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return false;
    return url.hostname.includes(".");
  } catch {
    return false;
  }
}

function clean(value: string) {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim();
}

function selectedPlatforms(value: string) {
  return value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

function platformListError(value: string) {
  const parts = selectedPlatforms(value);
  if (parts.length === 0) return "Choose at least one platform.";
  if (new Set(parts).size !== parts.length) return "Choose each platform once.";
  if (!parts.every((part) => isPlatform(part))) return "Choose a platform from the list.";
  return undefined;
}

export function validateInquiry(input: {
  kind: string;
  name: string;
  email: string;
  company: string;
  budget: string;
  platform: string;
  audienceSize: string;
  niche: string;
  goals: string;
  topics: string;
  profileLink: string;
}): { ok: true; value: Omit<Lead, "id" | "createdAt"> } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const kind = input.kind === "brand" || input.kind === "creator" ? input.kind : "";
  const name = clean(input.name);
  const email = clean(input.email);
  const company = clean(input.company);
  const budget = clean(input.budget);
  const platform = clean(input.platform);
  const audienceSize = clean(input.audienceSize);
  const niche = clean(input.niche);
  const goals = clean(input.goals);
  const topics = clean(input.topics);
  const profileLink = clean(input.profileLink);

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
    if (goals.length < 10) errors.goals = "Tell us what you want, in a sentence or two.";
    else if (goals.length > 4000) errors.goals = "Shorten this to under 4,000 characters.";
  }

  if (kind === "creator") {
    const platformError = platformListError(platform);
    if (platformError) errors.platform = platformError;
    if (!isAudienceSize(audienceSize)) errors.audienceSize = "Choose an audience size.";
    if (topics.length < 10) errors.topics = "Name the topics you can explain.";
    else if (topics.length > 4000) errors.topics = "Shorten this to under 4,000 characters.";
    if (!isHttpUrl(profileLink)) errors.profileLink = "Enter a link to your profile or channel.";
  }

  if (Object.keys(errors).length > 0 || !kind) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      kind,
      name,
      email,
      company: kind === "brand" ? company : "",
      budget: kind === "brand" ? budget : "",
      platform: kind === "creator" ? selectedPlatforms(platform).join(", ") : "",
      audienceSize: kind === "creator" ? audienceSize : "",
      niche: kind === "creator" && niche.length <= 160 ? niche : "",
      goals: kind === "brand" ? goals : "",
      topics: kind === "creator" ? topics : "",
      profileLink: kind === "creator" ? profileLink : "",
    },
  };
}
