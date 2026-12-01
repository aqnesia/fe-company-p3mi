import { fetchFromBackend } from "@/lib/api";
import { Locale } from "@/lib/i18n";
import { NewsItem } from "../types";

export const newsData: NewsItem[] = [];

function localizeNewsItem(item: NewsItem, locale: Locale): NewsItem {
  if (locale !== "zh-TW") return item;
  return {
    ...item,
    title: item.title_zh?.trim() ? item.title_zh : item.title,
    category: item.category_zh?.trim() ? item.category_zh : item.category,
    excerpt: item.excerpt_zh?.trim() ? item.excerpt_zh : item.excerpt,
    content: item.content_zh?.trim() ? item.content_zh : item.content,
  };
}

export async function getNewsList(locale: Locale = "en"): Promise<NewsItem[]> {
  const remote = await fetchFromBackend<NewsItem[]>("/api/news");
  if (remote && Array.isArray(remote)) {
    return remote.map((item) => localizeNewsItem(item, locale));
  }
  return newsData;
}

export async function getNewsArticle(
  idOrSlug: string,
  locale: Locale = "en"
): Promise<NewsItem | null> {
  const remote = await fetchFromBackend<NewsItem>(`/api/news/${encodeURIComponent(idOrSlug)}`);
  if (remote) {
    return localizeNewsItem(remote, locale);
  }
  return null;
}
