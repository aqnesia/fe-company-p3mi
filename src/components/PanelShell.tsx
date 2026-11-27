"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

interface PanelShellProps {
  adminName: string;
  adminEmail: string;
  children: React.ReactNode;
}

const PANEL_LINKS = [
  { href: "/updatedata", label: "Dashboard" },
  { href: "/updatedata/departures", label: "Departures" },
  { href: "/updatedata/news", label: "News" },
];

export default function PanelShell({ adminName, adminEmail, children }: PanelShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/panel/auth/logout", { method: "POST" });
    } finally {
      router.push("/updatedata/login");
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111729]">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E8ECEF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <Link href="/updatedata" className="font-semibold text-base tracking-tight shrink-0">
              P3MI Panel
            </Link>

            <nav className="hidden md:flex items-center gap-1" aria-label="Panel navigation">
              {PANEL_LINKS.map((link) => {
                const isActive =
                  link.href === "/updatedata"
                    ? pathname === "/updatedata"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3.5 py-2 rounded-full text-sm transition-colors ${
                      isActive
                        ? "bg-[#F2F5F7] border border-[#E2E8F0] font-medium text-[#111729]"
                        : "text-[#111729]/70 hover:text-[#111729]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline text-xs text-[#111729]/70 truncate max-w-[180px]" title={adminEmail}>
              {adminName}
            </span>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-full bg-[#F2F5F7] border border-[#E2E8F0] text-xs font-medium text-[#111729] hover:border-[#111729]/35 transition-colors"
            >
              View Site
            </a>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="px-3.5 py-1.5 rounded-full bg-[#F2F5F7] border border-[#E2E8F0] text-xs font-medium text-[#111729] hover:border-[#111729]/40 disabled:opacity-50 cursor-pointer"
            >
              {loggingOut ? "..." : "Logout"}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <nav
          className="md:hidden border-t border-[#E8ECEF] px-4 py-2 flex items-center gap-2 overflow-x-auto"
          aria-label="Mobile panel navigation"
        >
          {PANEL_LINKS.map((link) => {
            const isActive =
              link.href === "/updatedata"
                ? pathname === "/updatedata"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-[#F2F5F7] border border-[#E2E8F0] font-medium text-[#111729]"
                    : "text-[#111729]/70"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {children}
      </main>
    </div>
  );
}
