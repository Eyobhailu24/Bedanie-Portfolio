import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { getSnapshot } from "@/lib/portfolio-store";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteUrl) return [];
  const { data } = await getSnapshot();
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...data.projects.map((project) => ({
      url: siteUrl + "/work/" + project.slug,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
