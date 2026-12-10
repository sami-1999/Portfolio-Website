import { MetadataRoute } from "next";
import { SITE_URL } from "../lib/site";

// Only real, indexable URLs: search engines ignore #fragments, so on-page sections are not listed.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: SITE_URL, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/projects`, lastModified, changeFrequency: "weekly", priority: 0.8 },
  ];
}
