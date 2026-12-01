import React from "react";
import Image from "next/image";
import Link from "next/link";
import { NewsItem } from "@/modules/news/types";
import { Locale, withLocale } from "@/lib/i18n";

interface NewsCardProps {
  item: NewsItem;
  locale?: Locale;
  sizes?: string;
  ctaLabel?: string;
  showExcerpt?: boolean;
}

export default function NewsCard({
  item,
  locale = "en",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw",
  ctaLabel = "Read more",
  showExcerpt = true,
}: NewsCardProps) {
  const articleHref = withLocale(
    locale,
    `/news/${encodeURIComponent(String(item.slug || item.id))}`
  );
  const isBackendUpload = item.image.startsWith("/uploads/");

  return (
    <Link
      href={articleHref}
      className="w-full text-left bg-[#F2F5F7] border border-[#E2E8F0]/80 hover:border-[#111729]/25 rounded-[24px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-lg transition-all duration-200 flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111729] group"
    >
      <div className="relative w-full aspect-[16/10] bg-[#E2E8F0] overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          unoptimized={isBackendUpload}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes={sizes}
        />
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#F2F5F7] border border-[#E2E8F0] text-[#111729] text-[11px] font-medium uppercase tracking-wider">
              {item.category}
            </span>
            <span className="text-xs font-normal text-[#111729]/70">
              {item.date}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-semibold text-[#111729] tracking-tight leading-snug mb-2">
            {item.title}
          </h3>

          {showExcerpt && (
            <p className="text-xs sm:text-sm text-[#111729]/75 leading-relaxed line-clamp-3 font-normal">
              {item.excerpt}
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-medium text-[#111729]">
          <span>{ctaLabel}</span>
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
        </div>
      </div>
    </Link>
  );
}
