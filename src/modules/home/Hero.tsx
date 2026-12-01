"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { heroData } from "./data/heroData";
import { Locale, getDictionary } from "@/lib/i18n";

export default function Hero({ locale = "en" }: { locale?: Locale }) {
  const t = getDictionary(locale).hero;
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const textContentRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const morphContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playBtnRef = useRef<HTMLButtonElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isReady, setIsReady] = useState(false);

  // Animation values kept in refs for lag-free 60/120fps direct DOM manipulation
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const slotRectRef = useRef<{ left: number; top: number; width: number; height: number }>({
    left: 0,
    top: 0,
    width: 120,
    height: 48,
  });
  const rafIdRef = useRef<number | null>(null);
  const lastWidthRef = useRef<number>(0);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    }
  };

  // Measure slot position relative to the sticky viewport container
  const measureSlot = useCallback(() => {
    if (!slotRef.current || !stickyRef.current || !textContentRef.current) return;

    // Temporarily reset text container scale to capture clean physical layout coordinates
    const prevTransform = textContentRef.current.style.transform;
    textContentRef.current.style.transform = "none";

    const stickyRect = stickyRef.current.getBoundingClientRect();
    const slotRect = slotRef.current.getBoundingClientRect();

    if (slotRect.width > 0 && slotRect.height > 0) {
      slotRectRef.current = {
        left: slotRect.left - stickyRect.left,
        top: slotRect.top - stickyRect.top,
        width: slotRect.width,
        height: slotRect.height,
      };
      setIsReady(true);
    }

    textContentRef.current.style.transform = prevTransform;
  }, []);

  // Update morph container, text fade, and play button
  const updateMorph = useCallback(() => {
    const p = currentProgressRef.current;
    const slot = slotRectRef.current;
    if (!stickyRef.current || !morphContainerRef.current) return;

    const stickyWidth = stickyRef.current.offsetWidth || window.innerWidth;
    const stickyHeight = stickyRef.current.offsetHeight || window.innerHeight;
    const isMobile = stickyWidth < 640;

    // Morph completes earlier on mobile (75% vs 82%) so touch users see fullscreen clearly before unpinning
    const morphEnd = isMobile ? 0.75 : 0.82;
    const morphP = Math.min(1, p / morphEnd);

    // Responsive easing: immediate growth on mobile touch-scroll, smoothstep blend on desktop
    const smoothstep = morphP * morphP * (3 - 2 * morphP);
    const eased = isMobile
      ? 1 - Math.pow(1 - morphP, 2.2)
      : smoothstep * 0.7 + morphP * 0.3;

    // Target geometry: centered 16:9 landscape card on mobile, full viewport on desktop
    const horizontalMargin = isMobile ? 16 : 0;
    const targetWidth = stickyWidth - horizontalMargin * 2;
    const targetHeight = isMobile ? Math.round(targetWidth * (9 / 16)) : stickyHeight;
    const targetLeft = horizontalMargin;
    const targetTop = isMobile ? (stickyHeight - targetHeight) / 2 : 0;
    const targetRadius = isMobile ? 20 : 0;

    // Interpolate geometry from inline text slot to target landscape container
    const curLeft = slot.left + (targetLeft - slot.left) * eased;
    const curTop = slot.top + (targetTop - slot.top) * eased;
    const curWidth = slot.width + (targetWidth - slot.width) * eased;
    const curHeight = slot.height + (targetHeight - slot.height) * eased;
    const curRadius = (slot.height / 2) + (targetRadius - slot.height / 2) * eased;

    const container = morphContainerRef.current;
    container.style.transform = `translate3d(${curLeft}px, ${curTop}px, 0)`;
    container.style.width = `${curWidth}px`;
    container.style.height = `${curHeight}px`;
    container.style.borderRadius = `${curRadius}px`;

    // Border & backdrop transition: clean border when pill-sized, soft shadow when expanded
    if (morphP < 0.15) {
      container.style.border = "1px solid #D5E6FB";
      container.style.boxShadow = "0 4px 14px rgba(0, 0, 0, 0.08)";
      container.style.backgroundColor = "#F2F5F7";
    } else {
      container.style.border = isMobile ? "1px solid #E2E8F0" : "none";
      container.style.boxShadow = isMobile
        ? "0 20px 45px -12px rgba(17, 23, 41, 0.22)"
        : "0 25px 50px -12px rgba(0, 0, 0, 0.25)";
      container.style.backgroundColor = "#111729";
    }

    // Text content fade & scale: smoothly fades out during the first 30% of scroll
    if (textContentRef.current) {
      const textOpacity = Math.max(0, 1 - morphP * 3.0);
      const textScale = 1 - morphP * 0.08;
      textContentRef.current.style.opacity = textOpacity.toString();
      textContentRef.current.style.transform = `scale(${textScale})`;
      textContentRef.current.style.pointerEvents = textOpacity <= 0.05 ? "none" : "auto";
    }

    // Circular Play/Pause button fades in when video is sufficiently expanded
    if (playBtnRef.current) {
      if (morphP > 0.45) {
        const btnOpacity = Math.min(1, (morphP - 0.45) / 0.2);
        playBtnRef.current.style.opacity = btnOpacity.toString();
        playBtnRef.current.style.pointerEvents = btnOpacity > 0.5 ? "auto" : "none";
      } else {
        playBtnRef.current.style.opacity = "0";
        playBtnRef.current.style.pointerEvents = "none";
      }
    }
  }, []);

  useEffect(() => {
    // 1. Reset scroll restoration so browser refresh starts cleanly at top unless anchored by a hash
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      if (!window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    }

    const handleScroll = () => {
      if (!sectionRef.current || !stickyRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const stickyH = stickyRef.current.offsetHeight || window.innerHeight;
      const startOffset = sectionRef.current.offsetTop;
      const totalScrollable = sectionRef.current.offsetHeight - stickyH + startOffset;
      if (totalScrollable <= 0) return;

      // Start expanding immediately from scrollY > 0 without an 80px navbar dead-zone
      const scrolled = startOffset - rect.top;
      const progress = Math.min(Math.max(scrolled / totalScrollable, 0), 1);
      targetProgressRef.current = progress;
      if (progress <= 0.01) {
        measureSlot();
      }
    };

    const syncSlotAndMorph = (forceMeasure = false) => {
      const currentWidth = stickyRef.current?.offsetWidth || window.innerWidth;
      const widthChanged = currentWidth !== lastWidthRef.current;

      // Avoid layout reflow / scroll-anchor jumps when mobile URL bar resizes vertically mid-scroll
      if (forceMeasure || widthChanged || targetProgressRef.current < 0.02) {
        lastWidthRef.current = currentWidth;
        measureSlot();
      }
      handleScroll();
      updateMorph();
    };

    // 2. Immediate measurement and scroll progress sync
    lastWidthRef.current = stickyRef.current?.offsetWidth || window.innerWidth;
    measureSlot();
    handleScroll();
    currentProgressRef.current = targetProgressRef.current;
    updateMorph();

    const onResize = () => syncSlotAndMorph(false);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    // Track font load & width/slot layout shifts via ResizeObserver without causing vertical URL-bar jitter
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        syncSlotAndMorph(false);
      });
      if (stickyRef.current) resizeObserver.observe(stickyRef.current);
      if (slotRef.current) resizeObserver.observe(slotRef.current);
    }

    // Measure again after fonts are loaded to account for custom webfont metrics
    if (document.fonts) {
      document.fonts.ready.then(() => syncSlotAndMorph(true));
    }

    // Settled layout checks after initial paint (only if near top)
    const timer100 = setTimeout(() => syncSlotAndMorph(false), 100);
    const timer400 = setTimeout(() => syncSlotAndMorph(false), 400);

    // 60/120fps Dampened Lerp Animation Loop
    let isRunning = true;
    const loop = () => {
      if (!isRunning) return;

      const diff = targetProgressRef.current - currentProgressRef.current;
      if (Math.abs(diff) > 0.0005) {
        // Snappy lerp factor (0.22) keeps up smoothly with both mouse wheel and mobile touch momentum
        currentProgressRef.current += diff * 0.22;
        updateMorph();
      } else if (currentProgressRef.current !== targetProgressRef.current) {
        currentProgressRef.current = targetProgressRef.current;
        updateMorph();
      }

      rafIdRef.current = requestAnimationFrame(loop);
    };

    rafIdRef.current = requestAnimationFrame(loop);

    return () => {
      isRunning = false;
      clearTimeout(timer100);
      clearTimeout(timer400);
      if (resizeObserver) resizeObserver.disconnect();
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [measureSlot, updateMorph]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[155svh] sm:h-[235vh] bg-white [overflow-anchor:none]"
    >
      {/* Pinned Sticky Viewport (svh stays stable when mobile URL bar expands/collapses) */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-svh w-full overflow-hidden flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 bg-white [overflow-anchor:none]"
      >
        {/* Top-Right Decorative Smooth Curved Arcs with Flowing Gradient Beam */}
        <div
          className="absolute -top-12 -right-12 sm:top-0 sm:right-0 w-[55vw] max-w-[850px] h-[55vh] max-h-[700px] pointer-events-none select-none z-0"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 850 700"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full overflow-visible"
          >
            <defs>
              {/* Flowing Gradient for Top-Right Beam */}
              <linearGradient
                id="blueBeamTR"
                x1="120"
                y1="0"
                x2="850"
                y2="620"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#C62931" stopOpacity="0" />
                <stop offset="35%" stopColor="#C62931" stopOpacity="0.7" />
                <stop offset="75%" stopColor="#E24A52" stopOpacity="0.95" />
                <stop offset="92%" stopColor="#FCA5A5" stopOpacity="1" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.9" />
              </linearGradient>

              {/* Soft Glow Filter */}
              <filter id="glowTR" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Static Smooth Base Curves */}
            <path
              d="M 120 0 C 180 320, 480 580, 850 620"
              stroke="#C62931"
              strokeWidth="1.5"
              strokeOpacity="0.12"
              fill="none"
            />
            <path
              d="M 280 0 C 330 250, 560 460, 850 500"
              stroke="#C62931"
              strokeWidth="1.2"
              strokeOpacity="0.08"
              strokeDasharray="6 6"
              fill="none"
            />

            {/* Animated Flowing Gradient Beams */}
            <path
              d="M 120 0 C 180 320, 480 580, 850 620"
              stroke="url(#blueBeamTR)"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              filter="url(#glowTR)"
              style={{
                strokeDasharray: "280 1200",
                animation: "flowBeamTR 4.2s linear infinite",
              }}
            />
            <path
              d="M 280 0 C 330 250, 560 460, 850 500"
              stroke="url(#blueBeamTR)"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              style={{
                strokeDasharray: "220 1200",
                animation: "flowBeamTR 4.2s linear infinite 1.4s",
              }}
            />
          </svg>
        </div>

        {/* Bottom-Left Decorative Smooth Curved Arcs with Flowing Gradient Beam */}
        <div
          className="absolute -bottom-12 -left-12 sm:bottom-0 sm:left-0 w-[55vw] max-w-[850px] h-[55vh] max-h-[700px] pointer-events-none select-none z-0"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 850 700"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full overflow-visible"
          >
            <defs>
              {/* Flowing Gradient for Bottom-Left Beam */}
              <linearGradient
                id="blueBeamBL"
                x1="0"
                y1="120"
                x2="620"
                y2="700"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#C62931" stopOpacity="0" />
                <stop offset="35%" stopColor="#C62931" stopOpacity="0.7" />
                <stop offset="75%" stopColor="#E24A52" stopOpacity="0.95" />
                <stop offset="92%" stopColor="#FCA5A5" stopOpacity="1" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.9" />
              </linearGradient>

              {/* Soft Glow Filter */}
              <filter id="glowBL" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Static Smooth Base Curves */}
            <path
              d="M 0 120 C 320 180, 580 480, 620 700"
              stroke="#C62931"
              strokeWidth="1.5"
              strokeOpacity="0.12"
              fill="none"
            />
            <path
              d="M 0 280 C 250 330, 460 560, 500 700"
              stroke="#C62931"
              strokeWidth="1.2"
              strokeOpacity="0.08"
              strokeDasharray="6 6"
              fill="none"
            />

            {/* Animated Flowing Gradient Beams */}
            <path
              d="M 0 120 C 320 180, 580 480, 620 700"
              stroke="url(#blueBeamBL)"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              filter="url(#glowBL)"
              style={{
                strokeDasharray: "280 1200",
                animation: "flowBeamBL 4.5s linear infinite 0.6s",
              }}
            />
            <path
              d="M 0 280 C 250 330, 460 560, 500 700"
              stroke="url(#blueBeamBL)"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              style={{
                strokeDasharray: "220 1200",
                animation: "flowBeamBL 4.5s linear infinite 2.2s",
              }}
            />
          </svg>
        </div>

        {/* Global Keyframes for Flowing Gradient Beams & Initial Entrance */}
        <style>{`
          @keyframes flowBeamTR {
            0% {
              stroke-dashoffset: 1480;
            }
            100% {
              stroke-dashoffset: 0;
            }
          }
          @keyframes flowBeamBL {
            0% {
              stroke-dashoffset: 1480;
            }
            100% {
              stroke-dashoffset: 0;
            }
          }
          @keyframes heroFadeInUp {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>

        {/* 1. HERO CONTENT (Headline, Description) - Responsive Optical Center Offset */}
        <div className="w-full px-4 -translate-y-2 sm:-translate-y-8 md:-translate-y-12 lg:-translate-y-16">
          <div
            ref={textContentRef}
            className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center will-change-transform"
          >
            {/* Headline */}
            <h1 className="text-[26px] min-[390px]:text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#111729] leading-[1.2] sm:leading-[1.15] mb-4 sm:mb-6">
              {/* Line 1: Reload Entrance Animation via CSS (safe on 3G) */}
              <span
                className="block animate-[heroFadeInUp_0.8s_cubic-bezier(0.16,1,0.3,1)_both]"
              >
                {t.headlinePart1}
              </span>

              {/* Line 2: Keep vertically stationary so inline slot and morph video never desync */}
              <span
                className="inline-flex items-center justify-center flex-wrap min-[380px]:flex-nowrap gap-x-1.5 sm:gap-x-3 gap-y-1 sm:gap-y-2"
              >
                <span className="whitespace-nowrap">{t.headlinePart2}</span>

                {/* Inline Capsule Spacer (Shows poster on SSR before JS; becomes transparent spacer once video is ready) */}
                <span
                  ref={slotRef}
                  className={`relative inline-flex items-center justify-center align-middle mx-1 sm:mx-2 md:mx-2.5 w-16 sm:w-24 md:w-32 lg:w-36 h-7 sm:h-10 md:h-14 lg:h-16 rounded-full overflow-hidden -translate-y-0.5 sm:-translate-y-1 select-none flex-shrink-0 ${
                    isReady
                      ? "bg-transparent border border-transparent shadow-none"
                      : "bg-[#F2F5F7] border border-[#D5E6FB] shadow-md"
                  }`}
                  aria-hidden="true"
                >
                  {!isReady && (
                    <img
                      src={heroData.posterImage}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  )}
                </span>

                <span className="whitespace-nowrap">{t.headlinePart3}</span>
              </span>
            </h1>

            {/* Description: Reload Entrance Animation with Stagger Delay */}
            <p
              className="text-sm sm:text-base md:text-lg lg:text-xl text-[#677489] max-w-2xl mx-auto leading-relaxed font-normal px-2 animate-[heroFadeInUp_0.8s_cubic-bezier(0.16,1,0.3,1)_160ms_both]"
            >
              {t.description}
            </p>
          </div>
        </div>

        {/* 2. THE CONTINUOUS SINGLE SHOWREEL VIDEO CONTAINER (FLIP math + rAF lerp from inline capsule to full screen) */}
        <div
          ref={morphContainerRef}
          className="absolute top-0 left-0 z-20 overflow-hidden bg-[#F2F5F7] will-change-transform"
          style={{
            opacity: isReady ? 1 : 0,
            pointerEvents: isReady ? "auto" : "none",
          }}
        >
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="block w-full h-full object-cover"
            poster={heroData.posterImage}
          >
            <source src={heroData.videoUrl} type="video/mp4" />
          </video>

          {/* Centered Play/Pause Button overlay */}
          <button
            ref={playBtnRef}
            type="button"
            onClick={togglePlay}
            className="absolute inset-0 m-auto z-30 w-12 h-12 sm:w-18 sm:h-18 lg:w-20 lg:h-20 rounded-full bg-white/95 backdrop-blur-sm border border-white/40 flex items-center justify-center text-[#111729] hover:scale-105 active:scale-95 transition-transform shadow-2xl opacity-0 pointer-events-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FF9]"
            aria-label={isPlaying ? t.pauseVideo : t.playVideo}
          >
            {isPlaying ? (
              <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5 sm:ml-1" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
