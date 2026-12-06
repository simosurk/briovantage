import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl();
  const updated = new Date("2026-12-02T00:00:00.000Z");
  const routes = [
    "",
    "/about",
    "/pricing",
    "/blog",
    "/privacy",
    "/brands",
    "/creators",
    ...posts.map((post) => `/blog/${post.slug}`),
  ];
  return routes.map((route) => ({
    url: new URL(route || "/", origin).toString(),
    lastModified: updated,
  }));
}
