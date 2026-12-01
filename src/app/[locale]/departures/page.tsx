import type { Metadata } from "next";
import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { DeparturesListModule, getDeparturesList } from "@/modules/departures";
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
    title: t.departuresTitle,
    description: t.departuresDescription,
    alternates: {
      canonical: `/${locale}/departures`,
      languages: {
        en: "/en/departures",
        "zh-TW": "/zh-TW/departures",
        "x-default": "/en/departures",
      },
    },
    openGraph: {
      title: t.departuresTitle,
      description: t.departuresDescription,
      type: "website",
      url: `/${locale}/departures`,
      locale: locale === "zh-TW" ? "zh_TW" : "en_US",
    },
  };
}

async function DeparturesListLoader({ paramsPromise }: { paramsPromise: Promise<{ locale: string }> }) {
  const { locale } = await paramsPromise;
  if (!isValidLocale(locale)) {
    notFound();
  }
  const items = await getDeparturesList(locale);
  return <DeparturesListModule items={items} locale={locale} />;
}

export default function LocalizedDeparturesPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] text-sm text-[#111729]">
          Loading departures...
        </div>
      }
    >
      <DeparturesListLoader paramsPromise={params} />
    </Suspense>
  );
}
