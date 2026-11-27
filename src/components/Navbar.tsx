"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { navItems } from "@/modules/shared/data/navData";

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [hasShadow, setHasShadow] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY);

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const lastY = lastScrollYRef.current;
      const delta = currentY - lastY;

      setHasShadow(currentY > 20);

      // Always show near the very top of the page
      if (currentY <= 80) {
        setIsVisible(true);
        lastScrollYRef.current = currentY;
        return;
      }

      // Ignore tiny sub-4px touch jitter
      if (Math.abs(delta) < 4) {
        return;
      }

      if (delta > 0) {
        // Scrolling down -> hide navbar cleanly
        setIsVisible(false);
      } else {
        // Scrolling up even slightly -> immediately show navbar
        setIsVisible(true);
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === "/" && window.location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.pushState(null, "", "/");
      return;
    }

    if (href.startsWith("#") || href.startsWith("/#")) {
      const targetId = href.replace(/^\/?#/, "");
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", `#${targetId}`);
      }
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-[#E8ECEF] transition-all duration-300 ease-out will-change-transform ${
        isVisible ? "translate-y-0 opacity-100 pointer-events-auto" : "-translate-y-full opacity-0 pointer-events-none"
      } ${hasShadow ? "shadow-[0_4px_20px_rgba(17,23,41,0.06)]" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            aria-label="PT. Aqnesia Multi Usaha"
            className="flex items-center group focus-visible:ring-2 focus-visible:ring-[#111729] rounded-md p-1 shrink-0"
          >
            <Image
              src="/logo/logo.png"
              alt="PT. Aqnesia Multi Usaha"
              width={220}
              height={94}
              priority
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-[15px] font-medium text-[#111729] hover:text-[#006FF9] transition-colors py-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Navigation Links */}
          <nav className="flex md:hidden items-center gap-3.5 sm:gap-5" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-xs sm:text-sm font-semibold text-[#111729] hover:text-[#006FF9] transition-colors py-1"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
