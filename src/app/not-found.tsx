import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-white px-4 py-16 text-[#111729]">
      <div className="w-full max-w-lg bg-[#F2F5F7] border border-[#E2E8F0] rounded-[32px] p-8 sm:p-12 text-center shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
        <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#F2F5F7] border border-[#E2E8F0] text-[#111729] text-xs font-medium tracking-wider uppercase mb-6">
          Error 404
        </span>

        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111729] mb-3">
          Page Not Found
        </h1>

        <p className="text-sm sm:text-base text-[#111729]/75 leading-relaxed mb-8">
          The page you are looking for does not exist or has been moved.
        </p>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white border border-[#E2E8F0] hover:border-[#111729]/40 text-sm font-medium text-[#111729] transition-colors shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111729]"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}
