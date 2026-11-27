import type { Metadata } from "next";
import React, { Suspense } from "react";
import { NewsListModule, getNewsList } from "@/modules/news";

export const metadata: Metadata = {
  title: "News | P3MI - PT. AQNESIA MULTI USAHA",
  description:
    "Berita terbaru seputar angkatan keberangkatan PMI, kunjungan mitra industri Taiwan, dan program penempatan kerja luar negeri PT. AQNESIA MULTI USAHA.",
  alternates: {
    canonical: "/news",
  },
  openGraph: {
    title: "News | P3MI - PT. AQNESIA MULTI USAHA",
    description:
      "Informasi terbaru keberangkatan PMI, mitra industri Taiwan, dan program penempatan PT. AQNESIA MULTI USAHA.",
    type: "website",
    url: "/news",
  },
};

async function NewsListLoader() {
  const items = await getNewsList();
  return <NewsListModule items={items} />;
}

export default function NewsListPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] text-sm text-[#111729]">
          Loading news...
        </div>
      }
    >
      <NewsListLoader />
    </Suspense>
  );
}
