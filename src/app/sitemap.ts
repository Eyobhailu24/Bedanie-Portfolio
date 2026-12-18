import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { projects } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  const url = siteUrl;
  if (!url) return [];
  return [
    { url, changeFrequency: "monthly", priority: 1 },
    ...projects.map((project) => ({
      url: url + "/work/" + project.slug,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
