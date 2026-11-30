import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-30").toISOString();
  return [
    { url: `${SITE.url}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}/work/tinyintent`, lastModified, changeFrequency: "yearly", priority: 0.8 },
    { url: `${SITE.url}/work/kneen`, lastModified, changeFrequency: "yearly", priority: 0.8 },
    {
      url: `${SITE.url}/writing/teaching-a-budget-phone`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];
}
