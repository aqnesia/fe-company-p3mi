import React from "react";
import Link from "next/link";
import { newsData } from "./data/newsData";
import { NewsItem } from "./types";
import { SectionWaveBackground } from "@/components/WaveBackdrop";
import NewsCard from "@/components/NewsCard";

interface NewsSectionProps {
  items?: NewsItem[];
}

export default function NewsSection({ items = newsData }: NewsSectionProps) {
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
              News
            </h2>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal">
              Latest updates on departure batches, partner visits, and overseas placement programs.
            </p>
          </div>

          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#111729] hover:opacity-75 transition-opacity shrink-0 group"
          >
            <span>View All News</span>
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayItems.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
