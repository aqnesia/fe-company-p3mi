import type { Metadata } from "next";
import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { NewsListModule, getNewsList } from "@/modules/news";
import { LOCALES, getDictionary, isValidLocale } from "@/lib/i18n";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const t = getDictionary(locale).meta;

  return {
    title: t.newsTitle,
    description: t.newsDescription,
    alternates: {
      canonical: `/${locale}/news`,
      languages: {
        en: "/en/news",
        "zh-TW": "/zh-TW/news",
        "x-default": "/en/news",
      },
    },
    openGraph: {
      title: t.newsTitle,
      description: t.newsDescription,
      type: "website",
      url: `/${locale}/news`,
      locale: locale === "zh-TW" ? "zh_TW" : "en_US",
    },
  };
}

async function NewsListLoader({ paramsPromise }: { paramsPromise: Promise<{ locale: string }> }) {
  const { locale } = await paramsPromise;
  if (!isValidLocale(locale)) {
    notFound();
  }
  const items = await getNewsList(locale);
  return <NewsListModule items={items} locale={locale} />;
}

export default function LocalizedNewsPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] text-sm text-[#111729]">
          Loading news...
        </div>
      }
    >
      <NewsListLoader paramsPromise={params} />
    </Suspense>
  );
}
