import React from "react";
import CompanyProfile from "./CompanyProfile";
import { CardWaveAccent, SectionWaveBackground } from "@/components/WaveBackdrop";

export default function AboutUs() {
  return (
    <section
      id="about"
      className="relative w-full py-20 sm:py-28 md:py-32 bg-white border-t border-[#E8ECEF] overflow-hidden"
      aria-labelledby="about-heading"
    >
      <SectionWaveBackground variant="about" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bento Grid Container - Asymmetrical Futuristic Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          
          {/* ========================================================
              ROW 1, CARD 1 (5 cols): Greetings & Brand Identity
             ======================================================== */}
          <div className="lg:col-span-5 relative overflow-hidden rounded-[32px] bg-[#F2F5F7] p-7 sm:p-10 border border-[#E2E8F0]/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-xl hover:border-[#006FF9]/30 hover:-translate-y-1 flex flex-col justify-between group">
            {/* Flowing Wave Corner Accent */}
            <CardWaveAccent variant="card-top" />

            <div className="relative z-10">
              {/* Badge: Light #F2F5F7 pill matching cards */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F2F5F7] border border-[#E2E8F0] text-[#111729] text-xs font-medium tracking-wide w-fit mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#111729] animate-pulse" />
                About us
              </div>

              {/* Title & Company Name (Clean & Refined, Not Overly Bold) */}
              <h2
                id="about-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#111729] leading-tight mb-2"
              >
                Greetings
              </h2>
              <p className="text-sm sm:text-base font-medium tracking-wider text-[#111729] uppercase mb-8">
                PT AQNESIA MULTI USAHA
              </p>
            </div>

            {/* Inner Sub-Card: Official Sending Organization with Shield Icon */}
            <div className="relative z-10 p-5 rounded-2xl bg-white/90 backdrop-blur-sm border border-black/[0.04] shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#111729] text-white flex items-center justify-center shrink-0 shadow-sm">
                {/* Shield Check Icon */}
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[#111729] uppercase tracking-wider mb-1">
                  OFFICIAL SENDING ORGANIZATION
                </div>
                <p className="text-xs text-[#4B5565] leading-relaxed font-normal">
                  Indonesia Licensed Migrant Worker Placement Company (P3MI) dispatching certified, high-caliber human resources to Japan.
                </p>
              </div>
            </div>
          </div>

          {/* ========================================================
              ROW 1, CARD 2 (7 cols): Main Editorial Statement
             ======================================================== */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-[32px] bg-[#F2F5F7] p-8 sm:p-12 border border-[#E2E8F0]/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-xl hover:border-[#006FF9]/30 hover:-translate-y-1 flex flex-col justify-center group">
            {/* Flowing Wave Bottom Accent */}
            <CardWaveAccent variant="card-bottom" />

            <p className="text-base sm:text-lg lg:text-xl font-normal text-[#334155] leading-relaxed sm:leading-[1.6] relative z-10">
              Our company, <strong className="text-[#111729] font-semibold">PT AQNESIA MULTI USAHA</strong> as an Indonesian manpower sending organization, has been dispatching many excellent human resources to Japan through the{" "}
              <span className="text-[#111729] font-medium">Technical Intern Training Program</span>{" "}
              and the{" "}
              <span className="text-[#111729] font-medium">Specified Skilled Worker Program</span>.
            </p>
          </div>

          {/* ========================================================
              ROW 2, CARD 3 (4 cols): Training & Supply Commitment
             ======================================================== */}
          <div className="lg:col-span-4 relative overflow-hidden rounded-[32px] bg-[#F2F5F7] p-7 sm:p-9 border border-[#E2E8F0]/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-xl hover:border-[#006FF9]/30 hover:-translate-y-1 flex flex-col justify-between group">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#111729] text-white flex items-center justify-center shrink-0 mb-6 shadow-sm group-hover:scale-105 transition-transform">
                {/* Academic / Graduation Cap Icon */}
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 14v7" />
                </svg>
              </div>

              <p className="text-sm sm:text-[15px] text-[#4B5565] leading-relaxed font-normal">
                We are committed to providing a stable supply of personnel equipped with the skills and knowledge that meet your company’s needs, and to developing work-ready personnel through an appropriate training system.
              </p>
            </div>
          </div>

          {/* ========================================================
              ROW 2, CARD 4 (4 cols): Staff Expertise & Process Support
             ======================================================== */}
          <div className="lg:col-span-4 relative overflow-hidden rounded-[32px] bg-[#F2F5F7] p-7 sm:p-9 border border-[#E2E8F0]/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-xl hover:border-[#006FF9]/30 hover:-translate-y-1 flex flex-col justify-between group">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#111729] text-white flex items-center justify-center shrink-0 mb-6 shadow-sm group-hover:scale-105 transition-transform">
                {/* Users / Team Experience Icon */}
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>

              <p className="text-sm sm:text-[15px] text-[#4B5565] leading-relaxed font-normal">
                Furthermore, our staff possess extensive experience and professional expertise, and we manage the entire process from applicant selection, pre-departure training, to ongoing support in Japan. We have received high evaluations from Japanese companies and have built a strong track record as a trusted partner.
              </p>
            </div>
          </div>

          {/* ========================================================
              ROW 2, CARD 5 (4 cols): Strategic Long-Term Partnership
             ======================================================== */}
          <div className="lg:col-span-4 relative overflow-hidden rounded-[32px] bg-[#F2F5F7] p-7 sm:p-9 border border-[#E2E8F0]/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-xl hover:border-[#006FF9]/30 hover:-translate-y-1 flex flex-col justify-between group">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#111729] text-white flex items-center justify-center shrink-0 mb-6 shadow-sm group-hover:scale-105 transition-transform">
                {/* Link / Partnership Icon */}
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>
              </div>

              <p className="text-sm sm:text-[15px] text-[#4B5565] leading-relaxed font-normal">
                Going forward, we hope to further strengthen our cooperation with Japanese companies, not only in the field of human resources but also across a wide range of mutually beneficial areas, and to build long-term partnerships with Japanese enterprises.
              </p>
            </div>
          </div>

          {/* ========================================================
              ROW 3: Asymmetric Corporate Profile & Official Licenses
             ======================================================== */}
          <CompanyProfile />

          {/* ========================================================
              ROW 4, CARD 6 (12 cols): Futuristic Full-Width Closing Banner
             ======================================================== */}

        </div>
      </div>
    </section>
  );
}
