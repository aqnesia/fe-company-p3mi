"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DepartureDetailDialog from "@/components/DepartureDetailDialog";
import { placementShowcaseData } from "./data/departuresData";
import { PlacementCardItem } from "./types";
import { Locale, getDictionary, withLocale } from "@/lib/i18n";

interface DeparturesListModuleProps {
  items?: PlacementCardItem[];
  locale?: Locale;
}

export default function DeparturesListModule({
  items = placementShowcaseData,
  locale = "en",
}: DeparturesListModuleProps) {
  const [selectedItem, setSelectedItem] = useState<PlacementCardItem | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const t = getDictionary(locale).departures;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111729]">
      <Navbar locale={locale} />

      <main className="flex-1 bg-[#F8FAFC] pt-24 pb-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-14">
            <Link
              href={withLocale(locale, "/#departures")}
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
              {t.title}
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
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => {
                    openerRef.current = e.currentTarget;
                    setSelectedItem(item);
                  }}
                  className="w-full text-left bg-[#F2F5F7] border border-[#E2E8F0]/80 hover:border-[#111729]/25 rounded-[24px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-lg transition-all duration-200 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111729] group"
                >
                  <div className="relative w-full aspect-[16/10] bg-[#E2E8F0] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={`${item.field} - ${item.location} (${item.date})`}
                      fill
                      unoptimized={item.image.startsWith("/uploads/")}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[11px] font-medium text-[#111729]">
                          {item.location}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[11px] font-normal text-[#111729]/75">
                          {item.date}
                        </span>
                      </div>

                      <h2 className="text-lg sm:text-xl font-semibold text-[#111729] tracking-tight leading-snug mb-2">
                        {item.field}
                      </h2>

                      {item.detailPlaceholder && (
                        <p className="text-xs sm:text-sm text-[#111729]/75 line-clamp-2 leading-relaxed">
                          {item.detailPlaceholder}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer locale={locale} />

      <DepartureDetailDialog
        selectedItem={selectedItem}
        onClose={() => setSelectedItem(null)}
        openerRef={openerRef}
      />
    </div>
  );
}
