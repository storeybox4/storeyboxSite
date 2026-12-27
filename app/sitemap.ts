import type { MetadataRoute } from "next";
import { postPath, posts } from "./blog/posts";
import { siteUrl } from "./site";

// Bump a route's date when its page content meaningfully changes. Journal
// essays carry their own dates in blog/posts.ts.
// booth has its own sitemap at https://booth.storeybox.co/sitemap.xml.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-08-02"),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...posts.map((post) => ({
      url: `${siteUrl}${postPath(post)}`,
      lastModified: new Date(post.lastModified),
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
