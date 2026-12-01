import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NewsItem } from "./types";
import NewsCard from "@/components/NewsCard";
import { Locale, getDictionary, withLocale } from "@/lib/i18n";

interface NewsDetailModuleProps {
  article: NewsItem;
  relatedArticles: NewsItem[];
  locale?: Locale;
}

export default function NewsDetailModule({
  article,
  relatedArticles,
  locale = "en",
}: NewsDetailModuleProps) {
  const t = getDictionary(locale).news;
  const isBackendUpload = article.image.startsWith("/uploads/");

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111729]">
      <Navbar locale={locale} />

      <main className="flex-1 bg-white pt-24 pb-14 sm:pt-20 sm:pb-20">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-[#475569] mb-8">
            <Link
              href={withLocale(locale, "/#news")}
              className="inline-flex items-center gap-1.5 hover:text-[#111729] transition-colors"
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
              <span>{t.home}</span>
            </Link>
            <span aria-hidden="true" className="text-[#CBD5E1]">/</span>
            <Link href={withLocale(locale, "/news")} className="hover:text-[#111729] transition-colors">
              {t.allNews}
            </Link>
          </div>

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F2F5F7] border border-[#E2E8F0] text-[#111729] text-xs font-medium uppercase tracking-wider">
                {article.category}
              </span>
              <span className="text-sm font-normal text-[#111729]/70">
                {article.date}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#111729] leading-tight mb-4">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
              {article.excerpt}
            </p>
          </div>

          <div className="relative w-full aspect-[16/9] rounded-[28px] overflow-hidden bg-[#F2F5F7] border border-[#E2E8F0] mb-10">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              unoptimized={isBackendUpload}
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>

          <div className="prose prose-slate max-w-none text-base sm:text-lg text-[#334155] leading-relaxed space-y-6 pb-14 border-b border-[#E8ECEF] whitespace-pre-line">
            <p>{article.content}</p>
          </div>
        </article>

        {relatedArticles.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111729]">
                {t.moreNews}
              </h2>
              <Link
                href={withLocale(locale, "/news")}
                className="text-sm font-medium text-[#111729] hover:opacity-75 transition-opacity"
              >
                {t.viewAllArrow}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedArticles.map((item) => (
                <NewsCard
                  key={item.id}
                  item={item}
                  locale={locale}
                  ctaLabel={t.readMore}
                  showExcerpt={false}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer locale={locale} />
    </div>
  );
}
