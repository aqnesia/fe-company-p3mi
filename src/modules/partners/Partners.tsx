import React from "react";
import Image from "next/image";
import { SectionWaveBackground } from "@/components/WaveBackdrop";

const partners = [
  { name: "asora", logo: "/images/optimized/3471f637b91666e3f759ca50.avif" },
  { name: "gurufocus", logo: "/images/optimized/71526ff62cee02fb65cc8a81.avif" },
  { name: "Chi Protocol", logo: "/images/optimized/6a98a54d6648675f422c3c97.avif" },
  { name: "woo sender", logo: "/images/optimized/6f8c8ec6c931d4064fb9899e.avif" },
  { name: "AXA Stiftung Prävention", logo: "/images/optimized/ade56e42c9209c77482dab91.avif" },
  { name: "welf", logo: "/images/optimized/150855ecdf9017f4702e86de.avif" },
  { name: "Buzzbassador", logo: "/images/optimized/43945d087f17ab355ae00188.avif" },
  { name: "ExpertiseAI", logo: "/images/optimized/69319100738823fd7c71f64d.avif" },
  { name: "chargeflow", logo: "/images/optimized/776d92b959f0c04f32053ce3.avif" },
  { name: "noah labs", logo: "/images/optimized/237431de8b3199e7863ca101.avif" },
  { name: "xrecruiter", logo: "/images/optimized/2ddb79688c95093c0cbbff3b.avif" },
  { name: "BMKG", logo: "/images/optimized/3ecb3cc10d96783e7301c85f.avif" },
];

export default function Partners() {
  return (
    <section className="relative py-20 md:py-28 bg-white border-b border-[#E8ECEF] overflow-hidden">
      <SectionWaveBackground variant="partners" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#111729] mb-4">
          <span className="font-bold">Trusted</span> by Leading Employers in Taiwan
        </h2>
        <p className="text-sm sm:text-base text-[#677489] max-w-3xl mx-auto mb-16 leading-relaxed">
          We place Indonesian migrant workers across various sectors in Taiwan, from elderly care to internship programs, with employer partners in Taipei, Taichung, Kaohsiung, and Tainan.
        </p>

        {/* Partners 4x3 Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12 items-center justify-items-center">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="relative w-36 h-12 flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                fill
                className="object-contain"
                sizes="144px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
