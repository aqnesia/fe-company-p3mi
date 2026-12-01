import type { Metadata } from "next";
import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { NewsDetailModule, getNewsArticle, getNewsList } from "@/modules/news";
import { getDictionary, isValidLocale } from "@/lib/i18n";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, id } = await params;
  if (!isValidLocale(locale)) return {};

  const t = getDictionary(locale).meta;
  const article = await getNewsArticle(id, locale);

  if (!article) {
    return {
      title: t.newsNotFoundTitle,
    };
  }

  return {
    title: `${article.title} | P3MI`,
    description: article.excerpt,
    alternates: {
      canonical: `/${locale}/news/${encodeURIComponent(id)}`,
      languages: {
        en: `/en/news/${encodeURIComponent(id)}`,
        "zh-TW": `/zh-TW/news/${encodeURIComponent(id)}`,
        "x-default": `/en/news/${encodeURIComponent(id)}`,
      },
    },
    openGraph: {
      title: `${article.title} | P3MI`,
      description: article.excerpt,
      locale: locale === "zh-TW" ? "zh_TW" : "en_US",
    },
  };
}

async function NewsDetailLoader({
  paramsPromise,
}: {
  paramsPromise: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await paramsPromise;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const [article, allNews] = await Promise.all([
    getNewsArticle(id, locale),
    getNewsList(locale),
  ]);

  if (!article) {
    notFound();
  }

  const relatedArticles = allNews
    .filter((item) => String(item.id) !== String(article.id) && item.slug !== article.slug)
    .slice(0, 3);

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://p3mi.aqnesia.com";

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    image: article.image.startsWith("http")
      ? article.image
      : `${siteUrl}${article.image}`,
    publisher: {
      "@type": "Organization",
      name: "PT. AQNESIA MULTI USAHA",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo/logo.png`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <NewsDetailModule
        article={article}
        relatedArticles={relatedArticles}
        locale={locale}
      />
    </>
  );
}

export default function LocalizedNewsDetailPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-[#111729] text-sm">
          Loading article...
        </div>
      }
    >
      <NewsDetailLoader paramsPromise={params} />
    </Suspense>
  );
}
