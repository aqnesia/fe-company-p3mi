"use client";

import React, { useState } from "react";
import Image from "next/image";
import { servicesData } from "./data/servicesData";
import { SectionWaveBackground } from "@/components/WaveBackdrop";

const serviceImages: Record<string, string> = {
  "service-1": "/images/optimized/88bda2231701411228ac9164.avif",
  "service-2": "/images/optimized/904936b71f067170370f5016.avif",
  "service-3": "/images/optimized/cf0b0c7da9ddf912b6cf5d08.webp",
  "service-4": "/images/statistic-5-poster.avif",
};

export default function Services() {
  const [activeId, setActiveId] = useState<string>("service-1");

  const handleToggle = (id: string) => {
    setActiveId((prev) => (prev === id ? "" : id));
  };

  return (
    <section id="services" className="relative py-20 md:py-32 bg-white border-b border-[#E8ECEF] overflow-hidden">
      <SectionWaveBackground variant="services" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#111729] mb-4">
            ISIAN KONTEN Alur belajar / branding bidang kerja/
          </h2>
          <p className="text-base sm:text-lg text-[#677489] leading-relaxed">
            Workflow our progresss. . . . . . . . . . . . . .
          </p>
        </div>

        {/* Services Interactive List (Hover on Desktop, Accordion on Mobile) */}
        <div className="divide-y divide-[#E8ECEF] border-y border-[#E8ECEF]">
          {servicesData.map((service) => {
            const isActive = activeId === service.id;
            return (
              <div
                key={service.id}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") {
                    setActiveId(service.id);
                  }
                }}
                className={`py-6 sm:py-8 md:py-10 transition-colors ${
                  isActive ? "bg-[#F8FAFC]/50" : "hover:bg-[#F8FAFC]/30"
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  {/* Left: Accordion Trigger Header + Expandable Description */}
                  <div className="lg:col-span-7 flex flex-col justify-center">
                    <button
                      type="button"
                      onClick={() => handleToggle(service.id)}
                      aria-expanded={isActive}
                      aria-controls={`service-panel-${service.id}`}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111729] rounded-lg py-1"
                    >
                      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                        <span
                          className={`text-sm sm:text-base font-medium shrink-0 ${
                            isActive ? "text-[#111729]" : "text-[#677489]"
                          }`}
                        >
                          ({service.number})
                        </span>
                        <h3 className="text-xl sm:text-3xl lg:text-4xl font-semibold text-[#111729] transition-colors">
                          {service.title}
                        </h3>
                      </div>

                      {/* Mobile-only Accordion Chevron Indicator */}
                      <span
                        className={`lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border shrink-0 transition-all duration-200 ${
                          isActive
                            ? "bg-[#F2F5F7] border-[#111729]/25 text-[#111729] rotate-180"
                            : "bg-[#F2F5F7] border-[#E2E8F0] text-[#111729]"
                        }`}
                        aria-hidden="true"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </button>

                    {isActive && (
                      <div
                        id={`service-panel-${service.id}`}
                        className="mt-3 pl-8 sm:pl-10 space-y-2 animate-fadeIn"
                      >
                        <p className="text-sm sm:text-base font-medium text-[#111729]">
                          {service.tagline}
                        </p>
                        <p className="text-sm text-[#677489] leading-relaxed max-w-xl">
                          {service.description}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Right: Preview Mockup on Hover / Active */}
                  <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
                    {isActive ? (
                      <div className="relative w-full max-w-[380px] aspect-[16/10] rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-md bg-white">
                        <Image
                          src={serviceImages[service.id] || serviceImages["service-1"]}
                          alt={service.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 380px"
                        />
                      </div>
                    ) : (
                      <div className="hidden lg:block w-[380px]" />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
