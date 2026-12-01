import React from "react";
import Link from "next/link";
import { newsData } from "./data/newsData";
import { NewsItem } from "./types";
import { SectionWaveBackground } from "@/components/WaveBackdrop";
import NewsCard from "@/components/NewsCard";
import { Locale, getDictionary, withLocale } from "@/lib/i18n";

interface NewsSectionProps {
  items?: NewsItem[];
  locale?: Locale;
}

export default function NewsSection({
  items = newsData,
  locale = "en",
}: NewsSectionProps) {
  const t = getDictionary(locale).news;
  const displayItems = items.slice(0, 4);

  return (
    <section
      id="news"
      className="relative py-20 md:py-28 bg-[#F8FAFC] border-b border-[#E8ECEF] overflow-hidden"
    >
      <SectionWaveBackground variant="awards" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#111729] mb-4">
              {t.title}
            </h2>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal">
              {t.subtitle}
            </p>
          </div>

          <Link
            href={withLocale(locale, "/news")}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#111729] hover:opacity-75 transition-opacity shrink-0 group"
          >
            <span>{t.viewAll}</span>
            <svg
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {displayItems.length === 0 ? (
          <div className="bg-[#F2F5F7] border border-[#E2E8F0]/80 rounded-[24px] p-8 sm:p-10 text-center">
            <p className="text-sm sm:text-base font-medium text-[#111729]">
              {t.emptyTitle}
            </p>
            <p className="text-xs sm:text-sm text-[#475569] mt-1">
              {t.emptyDesc}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayItems.map((item) => (
              <NewsCard
                key={item.id}
                item={item}
                locale={locale}
                ctaLabel={t.readMore}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
