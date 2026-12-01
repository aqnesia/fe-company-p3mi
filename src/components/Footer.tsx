import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Locale, getDictionary, withLocale } from "@/lib/i18n";

interface FooterProps {
  locale?: Locale;
}

export default function Footer({ locale = "en" }: FooterProps) {
  const t = getDictionary(locale);

  return (
    <footer id="footer" className="bg-white border-t border-[#E8ECEF] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <Link
              href={withLocale(locale, "/")}
              className="inline-block mb-4"
              aria-label="PT. Aqnesia Multi Usaha"
            >
              <Image
                src="/logo/logo.png"
                alt="PT. Aqnesia Multi Usaha"
                width={240}
                height={102}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#677489] max-w-sm mb-6 leading-relaxed">
              {t.footer.description}
            </p>
            <div className="text-sm text-[#111729] font-medium">
              {t.footer.location}
            </div>
          </div>

          {/* Connect / Socials */}
          <div>
            <h3 className="text-sm font-medium text-[#111729] tracking-wider uppercase mb-4">
              {t.footer.connect}
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://www.facebook.com/profile.php?id=100088159598618"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#677489] hover:text-[#C62931] transition-colors"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/aqnesia_p3mi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#677489] hover:text-[#C62931] transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#footer"
                  className="text-sm text-[#677489] hover:text-[#C62931] transition-colors"
                >
                  TikTok
                </a>
              </li>
              <li>
                <a
                  href="#footer"
                  className="text-sm text-[#677489] hover:text-[#C62931] transition-colors"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>

          {/* Main Office Map (Rightmost 2 cols) */}
          <div className="md:col-span-2 lg:col-span-2">
            <h3 className="text-sm font-medium text-[#111729] tracking-wider uppercase mb-4">
              {t.footer.mainOffice}
            </h3>
            <div className="bg-[#F2F5F7] border border-[#E2E8F0] rounded-[20px] p-3 space-y-3">
              <div className="relative w-full h-44 sm:h-48 rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white">
                <iframe
                  title="Main Office PT. Aqnesia Multi Usaha Map"
                  src="https://maps.google.com/maps?q=PT.%20Aqnesia%20Multi%20Usaha%2C%20Jl.%20Dr.%20Moewardi%20No.%2017%20Purwosari%2C%20Laweyan%2C%20Surakarta%2C%20Jawa%20Tengah%2057142&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="px-1 flex flex-col gap-1.5">
                <p className="text-xs sm:text-sm text-[#111729]/80 leading-relaxed">
                  Jl. Dr. Moewardi No. 17 Purwosari, Laweyan, Surakarta, Jawa Tengah, Indonesia 57142
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=PT.+Aqnesia+Multi+Usaha,+Jl.+Dr.+Moewardi+No.+17+Purwosari,+Laweyan,+Surakarta,+Jawa+Tengah,+Indonesia+57142"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111729] hover:opacity-75 transition-opacity w-fit"
                >
                  <span>{t.footer.openMaps}</span>
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-[#E8ECEF] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#677489]">
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-6">
            <Link href={withLocale(locale, "/#about")} className="hover:text-[#111729] transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href={withLocale(locale, "/#about")} className="hover:text-[#111729] transition-colors">
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
