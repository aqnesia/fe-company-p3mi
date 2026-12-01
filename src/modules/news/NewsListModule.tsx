import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsCard from "@/components/NewsCard";
import { newsData } from "./data/newsData";
import { NewsItem } from "./types";
import { Locale, getDictionary, withLocale } from "@/lib/i18n";

interface NewsListModuleProps {
  items?: NewsItem[];
  locale?: Locale;
}

export default function NewsListModule({
  items = newsData,
  locale = "en",
}: NewsListModuleProps) {
  const t = getDictionary(locale).news;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111729]">
      <Navbar locale={locale} />

      <main className="flex-1 bg-[#F8FAFC] pt-24 pb-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-14">
            <Link
              href={withLocale(locale, "/#news")}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#111729] transition-colors mb-6"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              <span>{t.backHome}</span>
            </Link>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#111729] mb-4">
              {t.listTitle}
            </h1>
            <p className="text-base sm:text-lg text-[#475569] max-w-2xl leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {items.length === 0 ? (
            <div className="bg-[#F2F5F7] border border-[#E2E8F0]/80 rounded-[24px] p-10 text-center">
              <p className="text-base font-medium text-[#111729]">
                {t.emptyTitle}
              </p>
              <p className="text-sm text-[#475569] mt-1">
                {t.emptyDesc}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {items.map((item) => (
                <NewsCard
                  key={item.id}
                  item={item}
                  locale={locale}
                  ctaLabel={t.readArticle}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
