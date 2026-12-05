import type { Metadata } from "next";

export const siteName = "Brio VANTAGE";

export const siteDescription =
  "Brio VANTAGE matches technology companies with influencers who turn complex products into campaigns people trust.";

export const siteTagline = "Influencer marketing for technology companies.";

const productionOrigin = "https://briovantage.com";

export function siteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (raw) {
    try {
      return new URL(raw).origin;
    } catch {
      // Ignore a malformed override and use the origin for this environment.
    }
  }
  return process.env.NODE_ENV === "production" ? productionOrigin : "http://localhost:3000";
}

export function pageMeta({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} — ${siteName}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      type: "website",
      siteName,
      locale: "en_US",
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
  };
}
