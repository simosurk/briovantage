/** Shared orientation values. The inquiry form and the pricing page both read these. */

export const BUDGET_RANGES = [
  "Under $10,000",
  "$10,000–$25,000",
  "$25,000–$50,000",
  "$50,000–$100,000",
  "$100,000 and above",
  "Not sure yet",
] as const;

export const PLATFORMS = [
  "YouTube",
  "LinkedIn",
  "X",
  "TikTok",
  "Newsletter",
  "Other",
] as const;

export const AUDIENCE_SIZES = [
  "Under 10,000",
  "10,000–50,000",
  "50,000–250,000",
  "250,000–1,000,000",
  "Over 1,000,000",
] as const;

export type BudgetRange = (typeof BUDGET_RANGES)[number];
export type Platform = (typeof PLATFORMS)[number];
export type AudienceSize = (typeof AUDIENCE_SIZES)[number];

export function isBudgetRange(value: string): value is BudgetRange {
  return (BUDGET_RANGES as readonly string[]).includes(value);
}

export function isPlatform(value: string): value is Platform {
  return (PLATFORMS as readonly string[]).includes(value);
}

export function isAudienceSize(value: string): value is AudienceSize {
  return (AUDIENCE_SIZES as readonly string[]).includes(value);
}
