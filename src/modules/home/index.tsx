import React, { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WaveMotionScope } from "@/components/WaveBackdrop";
import Hero from "./Hero";
import { AboutUs } from "@/modules/about-us";
import { Partners } from "@/modules/partners";
import { Services } from "@/modules/services";
import { Statistics } from "@/modules/statistics";
import { NewsSection, getNewsList } from "@/modules/news";
import { DeparturesSection, getDeparturesList } from "@/modules/departures";

async function NewsLoader() {
  const items = await getNewsList();
  return <NewsSection items={items} />;
}

async function DeparturesLoader() {
  const items = await getDeparturesList();
  return <DeparturesSection items={items} />;
}

function SectionSkeleton({ id }: { id: string }) {
  return (
    <section id={id} className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-10 w-48 rounded-xl bg-[#F2F5F7] mb-8 animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="h-72 rounded-[24px] bg-[#F2F5F7] animate-pulse" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomeModule() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111729]">
      {/* Accessible skip link */}
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      {/* Persistent & Responsive Navbars */}
      <Navbar />

      {/* Main Semantic Page Content */}
      <main id="main" className="flex-1">
        <Hero />
        <WaveMotionScope>
          <AboutUs />
          <Partners />
          <Services />
          <Statistics />
          <Suspense fallback={<SectionSkeleton id="news" />}>
            <NewsLoader />
          </Suspense>
          <Suspense fallback={<SectionSkeleton id="departures" />}>
            <DeparturesLoader />
          </Suspense>
        </WaveMotionScope>
      </main>

      {/* Site Footer */}
      <Footer />
    </div>
  );
}
