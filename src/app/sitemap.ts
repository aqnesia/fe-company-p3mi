import type { MetadataRoute } from "next";
import { getNewsList } from "@/modules/news";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://p3mi.aqnesia.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/departures`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/news`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  try {
    const articles = await getNewsList();
    const newsRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
      url: `${siteUrl}/news/${article.slug || article.id}`,
      lastModified: article.date ? new Date(article.date) : new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    }));

    return [...staticRoutes, ...newsRoutes];
  } catch {
    return staticRoutes;
  }
}
