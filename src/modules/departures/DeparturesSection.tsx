"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { placementShowcaseData } from "./data/departuresData";
import { PlacementCardItem } from "./types";
import { SectionWaveBackground } from "@/components/WaveBackdrop";
import DepartureDetailDialog from "@/components/DepartureDetailDialog";
import { Locale, getDictionary, withLocale } from "@/lib/i18n";

const INITIAL_CARD_STEP_PX = 290;

function computeWrappedSignedOffset(index: number, offset: number, count: number): number {
  if (count <= 0) return 0;
  let diff = (((index + offset) % count) + count) % count;
  if (diff > count / 2) {
    diff -= count;
  }
  return diff;
}

function getArcTransform(diff: number, stepPx: number) {
  const absDiff = Math.abs(diff);
  const x = diff * stepPx;
  const y = diff * diff * 14;
  const rotate = diff * 4.5;
  const scale = Math.max(0.84, 1 - absDiff * 0.055);
  const opacity = Math.max(0, Math.min(1, (3.0 - absDiff) / 0.9));
  const zIndex = Math.round(20 - absDiff * 5);
  return { x, y, rotate, scale, opacity, zIndex, isVisible: absDiff <= 2.6 };
}

interface DeparturesSectionProps {
  items?: PlacementCardItem[];
  locale?: Locale;
}

export default function DeparturesSection({
  items = placementShowcaseData,
  locale = "en",
}: DeparturesSectionProps) {
  const t = getDictionary(locale).departures;
  const cardCount = items.length;
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [selectedItem, setSelectedItem] = useState<PlacementCardItem | null>(null);

  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const offsetRef = useRef(0);
  const targetOffsetRef = useRef<number | null>(null);
  const stepPxRef = useRef(INITIAL_CARD_STEP_PX);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const didDragRef = useRef(false);

  const applyCardPositions = useCallback(() => {
    const stepPx = stepPxRef.current;
    const offset = offsetRef.current;

    slideRefs.current.forEach((el, idx) => {
      if (!el) return;
      const diff = computeWrappedSignedOffset(idx, offset, cardCount);
      const { x, y, rotate, scale, opacity, zIndex, isVisible } = getArcTransform(diff, stepPx);
      el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), ${y.toFixed(2)}px, 0) rotate(${rotate.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(zIndex);
      el.style.pointerEvents = isVisible ? "auto" : "none";
    });
  }, [cardCount]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPref = () => {
      setPrefersReducedMotion(mq.matches);
    };
    updateMotionPref();
    mq.addEventListener("change", updateMotionPref);

    const updateStep = () => {
      stepPxRef.current = window.innerWidth < 640 ? 245 : window.innerWidth < 1024 ? 270 : 295;
      applyCardPositions();
    };
    updateStep();
    window.addEventListener("resize", updateStep, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
      lastTime = now;

      if (targetOffsetRef.current !== null) {
        const delta = targetOffsetRef.current - offsetRef.current;
        if (Math.abs(delta) < 0.002) {
          offsetRef.current = targetOffsetRef.current;
          targetOffsetRef.current = null;
        } else {
          offsetRef.current += delta * Math.min(1, dt * 10);
        }
        applyCardPositions();
      } else if (!isHoveredRef.current && !isDraggingRef.current && !selectedItem) {
        offsetRef.current += dt * 0.22;
        applyCardPositions();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const resetDrag = () => {
      isDraggingRef.current = false;
    };
    window.addEventListener("pointerup", resetDrag, { passive: true });
    window.addEventListener("pointercancel", resetDrag, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      mq.removeEventListener("change", updateMotionPref);
      window.removeEventListener("resize", updateStep);
      window.removeEventListener("pointerup", resetDrag);
      window.removeEventListener("pointercancel", resetDrag);
    };
  }, [applyCardPositions, prefersReducedMotion, selectedItem]);

  const centerOnCard = (index: number) => {
    const diff = computeWrappedSignedOffset(index, offsetRef.current, cardCount);
    const next = offsetRef.current - diff;
    if (prefersReducedMotion) {
      offsetRef.current = next;
      targetOffsetRef.current = null;
      applyCardPositions();
    } else {
      targetOffsetRef.current = next;
    }
  };

  const openDetailModal = (item: PlacementCardItem, triggerEl: HTMLButtonElement | null) => {
    openerRef.current = triggerEl;
    setSelectedItem(item);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    targetOffsetRef.current = null;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 12) {
      didDragRef.current = true;
    }
    offsetRef.current = dragStartOffsetRef.current + dx / stepPxRef.current;
    applyCardPositions();
  };

  const handlePointerUpOrCancel = () => {
    isDraggingRef.current = false;
  };

  return (
    <section
      id="departures"
      className="relative py-20 md:py-28 bg-white scroll-mt-20 overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Departures"
    >
      <SectionWaveBackground variant="testimonials" />

      {/* Header + View All + Carousel Controls */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#111729] mb-4">
              {t.title}
            </h2>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <Link
            href={withLocale(locale, "/departures")}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#111729] hover:opacity-75 transition-opacity shrink-0 group"
          >
            <span>{t.viewAll}</span>
            <svg
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Arc Carousel Stage */}
      {cardCount === 0 ? (
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F2F5F7] border border-[#E2E8F0]/80 rounded-[24px] p-8 sm:p-10 text-center">
            <p className="text-sm sm:text-base font-medium text-[#111729]">
              {t.emptyTitle}
            </p>
            <p className="text-xs sm:text-sm text-[#475569] mt-1">
              {t.emptyDesc}
            </p>
          </div>
        </div>
      ) : (
        <div
          className="relative z-10 w-full h-[390px] sm:h-[440px] select-none overflow-hidden touch-pan-y"
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") {
              isHoveredRef.current = true;
            }
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") {
              isHoveredRef.current = false;
            }
            handlePointerUpOrCancel();
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUpOrCancel}
          onPointerCancel={handlePointerUpOrCancel}
        >
          <div role="group" aria-label="Placement slides" className="relative w-full h-full pt-4">
            {items.map((item, idx) => {
              const diff = computeWrappedSignedOffset(idx, 0, cardCount);
              const { x, y, rotate, scale, opacity, zIndex, isVisible } = getArcTransform(
                diff,
                INITIAL_CARD_STEP_PX
              );

              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    slideRefs.current[idx] = el;
                  }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${cardCount}`}
                  style={{
                    transform: `translate3d(calc(-50% + ${x.toFixed(2)}px), ${y.toFixed(2)}px, 0) rotate(${rotate.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                    opacity: opacity.toFixed(3),
                    zIndex,
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                  className="absolute top-4 left-1/2 w-[250px] sm:w-[285px] will-change-transform"
                >
                  <button
                    type="button"
                    onFocus={() => centerOnCard(idx)}
                    onClick={(e) => {
                      if (didDragRef.current) {
                        didDragRef.current = false;
                        return;
                      }
                      openDetailModal(item, e.currentTarget);
                    }}
                    className="w-full text-left bg-[#F2F5F7] border border-[#E2E8F0]/80 hover:border-[#111729]/30 rounded-[24px] overflow-hidden shadow-[0_12px_32px_rgba(17,23,41,0.08)] hover:shadow-[0_18px_40px_rgba(17,23,41,0.12)] transition-[border-color,box-shadow] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111729] group"
                  >
                    <div className="relative w-full aspect-[16/10] bg-[#E2E8F0] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={`${item.field} - Penempatan ${item.location} (${item.date})`}
                        fill
                        unoptimized={item.image.startsWith("/uploads/")}
                        draggable={false}
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 250px, 285px"
                      />
                    </div>

                    <div className="p-5">
                      <h3 className="text-base sm:text-lg font-semibold text-[#111729] tracking-tight leading-snug mb-2">
                        {item.field}
                      </h3>
                      <div className="space-y-1 text-xs sm:text-sm text-[#111729]/75">
                        <p>{item.date}</p>
                        <p>{item.location}</p>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <DepartureDetailDialog
        selectedItem={selectedItem}
        onClose={() => setSelectedItem(null)}
        openerRef={openerRef}
      />
    </section>
  );
}
