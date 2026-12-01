import React from "react";
import { SectionWaveBackground } from "@/components/WaveBackdrop";
import { Locale, getDictionary } from "@/lib/i18n";

export default function Partners({ locale = "en" }: { locale?: Locale }) {
  const t = getDictionary(locale).partners;

  return (
    <section className="relative py-20 md:py-28 bg-white border-b border-[#E8ECEF] overflow-hidden">
      <SectionWaveBackground variant="partners" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#111729] mb-4">
          <span className="font-bold">{t.titleBold}</span>
          {t.titleRest}
        </h2>
        <p className="text-sm sm:text-base text-[#677489] max-w-3xl mx-auto mb-12 leading-relaxed">
          {t.subtitle}
        </p>

        {/* On Going Status Card */}
        <div className="max-w-xl mx-auto bg-[#F2F5F7] border border-[#E2E8F0]/80 rounded-[24px] p-8 sm:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-xs font-medium text-[#111729] uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#C62931] animate-pulse" />
            {t.onGoingBadge}
          </div>
          <p className="text-sm sm:text-base font-medium text-[#111729]">
            {t.onGoingTitle}
          </p>
          <p className="text-xs sm:text-sm text-[#475569] mt-1.5 leading-relaxed">
            {t.onGoingDesc}
          </p>
        </div>
      </div>
    </section>
  );
}
