import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl();
  const updated = new Date("2026-12-05T00:00:00.000Z");
  const routes = [
    "",
    "/brands",
    "/creators",
    "/about",
    "/pricing",
    "/blog",
    "/privacy",
    ...posts.map((post) => `/blog/${post.slug}`),
  ];
  return routes.map((route) => ({
    url: new URL(route || "/", origin).toString(),
    lastModified: updated,
  }));
}
