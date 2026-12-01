import type { Metadata } from "next";
import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import HomeModule from "@/modules/home";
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
    title: t.homeTitle,
    description: t.homeDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        "zh-TW": "/zh-TW",
        "x-default": "/en",
      },
    },
    openGraph: {
      title: t.homeTitle,
      description: t.homeDescription,
      type: "website",
      url: `/${locale}`,
      locale: locale === "zh-TW" ? "zh_TW" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: t.homeTitle,
      description: t.homeDescription,
    },
  };
}

async function LocalizedHomeLoader({
  paramsPromise,
}: {
  paramsPromise: Promise<{ locale: string }>;
}) {
  const { locale } = await paramsPromise;
  if (!isValidLocale(locale)) {
    notFound();
  }
  return <HomeModule locale={locale} />;
}

export default function LocalizedHomePage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-sm text-[#111729]">
          Loading...
        </div>
      }
    >
      <LocalizedHomeLoader paramsPromise={params} />
    </Suspense>
  );
}
