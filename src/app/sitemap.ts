import type { MetadataRoute } from "next";
import { getNewsList } from "@/modules/news";
import { LOCALES } from "@/lib/i18n";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://p3mi.aqnesia.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = LOCALES.flatMap((locale) => [
    {
      url: `${siteUrl}/${locale}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: locale === "en" ? 1 : 0.95,
      alternates: {
        languages: {
          en: `${siteUrl}/en`,
          "zh-TW": `${siteUrl}/zh-TW`,
        },
      },
    },
    {
      url: `${siteUrl}/${locale}/departures`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
      alternates: {
        languages: {
          en: `${siteUrl}/en/departures`,
          "zh-TW": `${siteUrl}/zh-TW/departures`,
        },
      },
    },
    {
      url: `${siteUrl}/${locale}/news`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          en: `${siteUrl}/en/news`,
          "zh-TW": `${siteUrl}/zh-TW/news`,
        },
      },
    },
  ]);

  try {
    const articles = await getNewsList();
    const newsRoutes: MetadataRoute.Sitemap = articles.flatMap((article) => {
      const slug = encodeURIComponent(String(article.slug || article.id));
      const lastModified = article.date ? new Date(article.date) : new Date();
      return LOCALES.map((locale) => ({
        url: `${siteUrl}/${locale}/news/${slug}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: {
          languages: {
            en: `${siteUrl}/en/news/${slug}`,
            "zh-TW": `${siteUrl}/zh-TW/news/${slug}`,
          },
        },
      }));
    });

    return [...staticRoutes, ...newsRoutes];
  } catch {
    return staticRoutes;
  }
}
