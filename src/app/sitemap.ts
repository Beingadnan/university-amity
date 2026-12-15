import type { MetadataRoute } from "next";
import { programmes, SITE_URL, VERIFIED_ON } from "@/content/programmes";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(VERIFIED_ON + "T00:00:00Z");
  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/fees`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    ...programmes.map((p) => ({ url: `${SITE_URL}/${p.slug}`, lastModified, changeFrequency: "weekly" as const, priority: 0.8 })),
    { url: `${SITE_URL}/about`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/contact`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/terms`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
