"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Locale, getDictionary, switchLocalePath, withLocale } from "@/lib/i18n";

interface NavbarProps {
  locale?: Locale;
}

export default function Navbar({ locale = "en" }: NavbarProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [hasShadow, setHasShadow] = useState(false);
  const lastScrollYRef = useRef(0);
  const pathname = usePathname();
  const router = useRouter();
  const t = getDictionary(locale);

  const navItems = [
    { label: t.nav.home, href: withLocale(locale, "/") },
    { label: t.nav.aboutUs, href: withLocale(locale, "/#about") },
    { label: t.nav.blog, href: withLocale(locale, "/#departures") },
  ];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY);

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const lastY = lastScrollYRef.current;
      const delta = currentY - lastY;

      setHasShadow(currentY > 20);

      if (currentY <= 80) {
        setIsVisible(true);
        lastScrollYRef.current = currentY;
        return;
      }

      if (Math.abs(delta) < 4) {
        return;
      }

      if (delta > 0) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const homePath = withLocale(locale, "/");
    if (href === homePath && (pathname === homePath || pathname === "/")) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.pushState(null, "", homePath);
      return;
    }

    const hashIndex = href.indexOf("#");
    if (hashIndex !== -1 && (pathname === homePath || pathname === "/")) {
      const targetId = href.slice(hashIndex + 1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", `${homePath}#${targetId}`);
      }
    }
  };

  const handleSwitchLocale = (targetLocale: Locale) => {
    if (targetLocale === locale) return;
    const nextPath = switchLocalePath(pathname || `/${locale}`, targetLocale);
    router.push(nextPath);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-[#E8ECEF] transition-all duration-300 ease-out will-change-transform ${
        isVisible ? "translate-y-0 opacity-100 pointer-events-auto" : "-translate-y-full opacity-0 pointer-events-none"
      } ${hasShadow ? "shadow-[0_4px_20px_rgba(17,23,41,0.06)]" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-3">
          {/* Brand Logo */}
          <Link
            href={withLocale(locale, "/")}
            onClick={(e) => handleNavClick(e, withLocale(locale, "/"))}
            aria-label="PT. Aqnesia Multi Usaha"
            className="flex items-center group focus-visible:ring-2 focus-visible:ring-[#111729] rounded-md p-1 shrink-0"
          >
            <Image
              src="/logo/logo.png"
              alt="PT. Aqnesia Multi Usaha"
              width={220}
              height={94}
              priority
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-[15px] font-medium text-[#111729] hover:text-[#C62931] transition-colors py-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Controls: Mobile Links + Language Switcher */}
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            <nav className="flex md:hidden items-center gap-2.5 sm:gap-4" aria-label="Mobile Navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-xs sm:text-sm font-medium text-[#111729] hover:text-[#C62931] transition-colors py-1"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div
              className="inline-flex p-0.5 rounded-full bg-[#F2F5F7] border border-[#E2E8F0]"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => handleSwitchLocale("en")}
                aria-pressed={locale === "en"}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-medium transition-all cursor-pointer ${
                  locale === "en"
                    ? "bg-white text-[#111729] shadow-xs border border-[#E2E8F0]"
                    : "text-[#475569] hover:text-[#111729]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleSwitchLocale("zh-TW")}
                aria-pressed={locale === "zh-TW"}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                  locale === "zh-TW"
                    ? "bg-white text-[#111729] shadow-xs border border-[#E2E8F0]"
                    : "text-[#475569] hover:text-[#111729]"
                }`}
              >
                繁體中文
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
