"use client";

import React, { useEffect, useRef, useState } from "react";
import { CardWaveAccent } from "@/components/WaveBackdrop";
import { Locale, getDictionary } from "@/lib/i18n";

interface LicenseItem {
  code: string;
  title: string;
  number: string;
  badge?: string;
  isPrimary?: boolean;
  isPlaceholder?: boolean;
}

const COMPANY_IDENTITY = {
  companyName: "PT. AQNESIA MULTI USAHA",
  director: "ANDRIAN REFIANTO",
  locationLabel: "PT AQNESIA MULTI USAHA",
  locationAddress:
    "JL. DR. MOEWARDI NO. 17, PURWOSARI, Laweyan, Surakarta, Jawa Tengah, Indonesia 57142",
};

let lastAnnouncement = "";

function legacyCopyText(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0;pointer-events:none;";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

function CopyActionButton({
  value,
  itemLabel,
  surface = "light",
  copyLabel = "Copy",
  copiedLabel = "Copied",
  failedLabel = "Copy failed",
  tooltipPlacement = "bottom",
}: {
  value: string;
  itemLabel: string;
  surface?: "light" | "dark";
  copyLabel?: string;
  copiedLabel?: string;
  failedLabel?: string;
  tooltipPlacement?: "top" | "bottom";
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const [liveMessage, setLiveMessage] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const announce = (ok: boolean) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    let nextMessage = ok ? copiedLabel : failedLabel;
    if (nextMessage === lastAnnouncement) {
      nextMessage += "\u00A0";
    }
    lastAnnouncement = nextMessage;

    setStatus(ok ? "copied" : "failed");
    setLiveMessage("");
    requestAnimationFrame(() => {
      setLiveMessage(nextMessage);
    });

    timerRef.current = setTimeout(() => {
      setStatus("idle");
      setLiveMessage("");
    }, 2000);
  };

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        announce(true);
        return;
      }
      announce(legacyCopyText(value));
    } catch {
      announce(legacyCopyText(value));
    }
  };

  const isCopied = status === "copied";
  const isFailed = status === "failed";

  const buttonThemeClass =
    surface === "dark"
      ? "bg-[#111729] border border-[#64748B] text-[#E2E8F0] hover:border-white hover:text-white active:scale-[0.98]"
      : "bg-white border border-[#64748B] text-[#111729] hover:border-[#111729] hover:text-[#111729] active:scale-[0.98]";

  const bubbleThemeClass =
    surface === "dark"
      ? "bg-[#111729] border border-white/40 text-white"
      : "bg-[#111729] border border-[#111729] text-white";

  return (
    <span className="relative inline-flex items-center shrink-0">
      <button
        type="button"
        onClick={handleCopy}
        data-copied={isCopied ? "" : undefined}
        data-failed={isFailed ? "" : undefined}
        className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111729] ${buttonThemeClass}`}
      >
        {isCopied ? (
          <svg
            className="w-3.5 h-3.5 text-[#111729] shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          <svg
            className="w-3.5 h-3.5 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
        )}
        <span>{copyLabel}</span>
        <span className="sr-only">{` ${itemLabel}`}</span>
      </button>

      {/* External live-region feedback bubble (visibility managed via opacity only for screen reader reliability) */}
      <span
        role="status"
        className={`pointer-events-none absolute right-0 z-20 px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap shadow-md transition-opacity duration-150 ${
          tooltipPlacement === "top" ? "bottom-full mb-1.5" : "top-full mt-1.5"
        } ${bubbleThemeClass} ${
          liveMessage ? "opacity-100" : "opacity-0"
        }`}
      >
        {liveMessage}
      </span>
    </span>
  );
}

export default function CompanyProfile({ locale = "en" }: { locale?: Locale }) {
  const t = getDictionary(locale).companyProfile;

  const companyLicenses: LicenseItem[] = [
    {
      code: "01",
      title: t.sip3miTitle,
      number: "1604230018125",
      badge: t.primaryBadge,
      isPrimary: true,
    },
    // Hidden temporarily until official NIB number is provided
    // {
    //   code: "02",
    //   title: t.nibTitle,
    //   number: t.nibPlaceholder,
    //   isPlaceholder: true,
    // },
  ];

  return (
    <div className="lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
      {/* ========================================================
          LEFT COLUMN (5 cols): Corporate Identity & Office Dossier
         ======================================================== */}
      <div className="lg:col-span-5 relative overflow-hidden rounded-[32px] bg-[#F2F5F7] text-[#111729] p-6 sm:p-8 lg:p-10 border border-[#E2E8F0]/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-xl hover:border-[#111729]/25 flex flex-col justify-between gap-8 group">
        <CardWaveAccent variant="card-top" tone="light" />
        <div className="relative z-10 min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-widest text-[#111729] mb-2">
            {t.dossier}
          </p>
          <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#111729] mb-6">
            {t.title}
          </h3>

          {/* Company Name */}
          <div className="pb-5 border-b border-[#E2E8F0]">
            <div className="text-xs font-normal text-[#475569] mb-1">{t.companyNameLabel}</div>
            <div className="text-lg sm:text-xl font-medium tracking-tight text-[#111729] break-words">
              {COMPANY_IDENTITY.companyName}
            </div>
          </div>

          {/* Establishment & Representative Director */}
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4 pt-5">
            <div className="min-w-0">
              <div className="text-xs font-normal text-[#475569] mb-1">{t.establishmentLabel}</div>
              <div className="text-sm sm:text-base font-medium text-[#111729]">
                {t.establishmentValue}
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-xs font-normal text-[#475569] mb-1">
                {t.directorLabel}
              </div>
              <div className="text-sm sm:text-base font-medium text-[#111729] break-words">
                {COMPANY_IDENTITY.director}
              </div>
            </div>
          </div>
        </div>

        {/* Main Office Location Sub-Card */}
        <div className="relative z-10 p-5 rounded-2xl bg-white/90 backdrop-blur-sm border border-black/[0.04] shadow-sm flex flex-col gap-3 min-w-0">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5 min-w-0">
              <svg
                className="w-4 h-4 text-[#111729] shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="text-xs font-medium uppercase tracking-wider text-[#111729]">
                {COMPANY_IDENTITY.locationLabel}
              </span>
            </div>

            <CopyActionButton
              value={COMPANY_IDENTITY.locationAddress}
              itemLabel="Main Office address"
              surface="light"
              copyLabel={t.copy}
              copiedLabel={t.copied}
              failedLabel={t.copyFailed}
            />
          </div>

          <p className="text-sm text-[#475569] leading-relaxed break-words">
            {COMPANY_IDENTITY.locationAddress}
          </p>
        </div>
      </div>

      {/* ========================================================
          RIGHT COLUMN (7 cols): Asymmetric Stepped Official Licenses Registry
         ======================================================== */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-4 sm:gap-5 min-w-0">
        {/* Header Bar */}
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
          <div className="text-xs font-medium uppercase tracking-wider text-[#475569]">
            {t.licensesHeading}
          </div>
          <div className="text-xs font-medium text-[#111729]">
            {t.licensesSub}
          </div>
        </div>

        {/* Tiered License Grid: Flagship SIP3MI spans full width, NIB follows cleanly */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-5 flex-1">
          {companyLicenses.map((license) => (
            <div
              key={license.code}
              className={`${
                license.isPrimary
                  ? "md:col-span-2 lg:col-span-1 xl:col-span-2 bg-[#F2F5F7] border border-[#E2E8F0]/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)] rounded-[28px] p-6 sm:p-8"
                  : "md:col-span-2 lg:col-span-1 xl:col-span-2 bg-[#F2F5F7] border border-[#E2E8F0]/80 rounded-[24px] p-6 sm:p-7"
              } relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-[#111729]/25 flex flex-col justify-between gap-5 min-w-0 group`}
            >
              {license.isPrimary && <CardWaveAccent variant="card-banner" tone="light" />}

              <div className="relative z-10 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="inline-block text-xs font-medium tracking-wider text-[#111729]">
                      {t.licensePrefix} {license.code}
                    </span>
                    {license.badge && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[11px] font-normal text-[#111729]">
                        {license.badge}
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm sm:text-base font-normal text-[#475569] leading-snug">
                    {license.title}
                  </h4>
                </div>
              </div>

              <div className="relative z-10 pt-3 border-t border-[#E2E8F0] min-w-0 flex items-center justify-between gap-4">
                <div
                  className={`${
                    license.isPlaceholder
                      ? "text-sm sm:text-base font-normal text-[#64748B]"
                      : license.isPrimary
                      ? "text-xl sm:text-2xl lg:text-[26px] font-medium tracking-tight text-[#111729] tabular-nums"
                      : "text-lg sm:text-xl font-medium tracking-tight text-[#111729] tabular-nums"
                  } break-all sm:break-words min-w-0`}
                >
                  {license.number}
                </div>

                {!license.isPlaceholder && (
                  <CopyActionButton
                    value={license.number}
                    itemLabel={`${license.title} license number`}
                    surface="light"
                    copyLabel={t.copy}
                    copiedLabel={t.copied}
                    failedLabel={t.copyFailed}
                    tooltipPlacement="top"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
