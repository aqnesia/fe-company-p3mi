import type { Metadata } from "next";
import React, { Suspense } from "react";
import { DeparturesListModule, getDeparturesList } from "@/modules/departures";

export const metadata: Metadata = {
  title: "Departures | P3MI - PT. AQNESIA MULTI USAHA",
  description:
    "Daftar keberangkatan, bidang pekerjaan, tanggal pemberangkatan, dan lokasi penempatan Pekerja Migran Indonesia ke Taiwan bersama PT. AQNESIA MULTI USAHA.",
  alternates: {
    canonical: "/departures",
  },
  openGraph: {
    title: "Departures | P3MI - PT. AQNESIA MULTI USAHA",
    description:
      "Daftar keberangkatan dan penempatan kerja resmi Pekerja Migran Indonesia ke Taiwan bersama PT. AQNESIA MULTI USAHA.",
    type: "website",
    url: "/departures",
  },
};

async function DeparturesListLoader() {
  const items = await getDeparturesList();
  return <DeparturesListModule items={items} />;
}

export default function DeparturesListPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] text-sm text-[#111729]">
          Loading departures...
        </div>
      }
    >
      <DeparturesListLoader />
    </Suspense>
  );
}
