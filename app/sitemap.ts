import type { MetadataRoute } from "next";

const siteUrl = "https://www.storeybox.club";

// Bump a route's date when its page content meaningfully changes.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-08-02"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/booth`,
      lastModified: new Date("2026-07-30"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/blog/why-storeybox-exists`,
      lastModified: new Date("2026-07-30"),
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/blog/everyone-wants-to-be-seen`,
      lastModified: new Date("2026-07-30"),
      changeFrequency: "yearly",
      priority: 0.8,
    },
  ];
}
