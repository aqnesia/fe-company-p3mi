"use client";

import React, { createContext, useContext, useId, useState } from "react";

export type WaveSectionVariant =
  | "about"
  | "partners"
  | "services"
  | "statistics"
  | "work"
  | "awards"
  | "testimonials";

export type CardWaveVariant = "card-top" | "card-bottom" | "card-banner";

interface WaveStrandConfig {
  d: string;
  direction: "ltr" | "rtl";
  isDashedGuide?: boolean;
  baseOpacity: number;
  hasBeam?: boolean;
  beamDash?: string;
  duration?: string;
  delay?: string;
}

interface WaveMotionContextValue {
  isPaused: boolean;
  togglePaused: () => void;
}

const WaveMotionContext = createContext<WaveMotionContextValue>({
  isPaused: false,
  togglePaused: () => {},
});

const WAVE_CONFIGS: Record<WaveSectionVariant, { strands: WaveStrandConfig[] }> = {
  about: {
    strands: [
      {
        d: "M -80 130 C 320 20, 620 420, 1520 230",
        direction: "ltr",
        baseOpacity: 0.14,
        hasBeam: true,
        beamDash: "220 1300",
        duration: "7.2s",
        delay: "0s",
      },
      {
        d: "M -80 190 C 360 85, 680 465, 1520 285",
        direction: "ltr",
        isDashedGuide: true,
        baseOpacity: 0.09,
        hasBeam: false,
      },
      {
        d: "M 1520 560 C 1020 380, 480 680, -80 490",
        direction: "rtl",
        baseOpacity: 0.13,
        hasBeam: true,
        beamDash: "200 1320",
        duration: "8.4s",
        delay: "2.1s",
      },
    ],
  },
  partners: {
    strands: [
      {
        d: "M -80 510 C 340 380, 1080 610, 1520 430",
        direction: "ltr",
        baseOpacity: 0.12,
        hasBeam: true,
        beamDash: "210 1310",
        duration: "7.8s",
        delay: "0.8s",
      },
      {
        d: "M 1520 140 C 1040 245, 420 55, -80 185",
        direction: "rtl",
        baseOpacity: 0.1,
        hasBeam: true,
        beamDash: "180 1340",
        duration: "9s",
        delay: "3.2s",
      },
      {
        d: "M -80 560 C 370 430, 1110 650, 1520 480",
        direction: "ltr",
        isDashedGuide: true,
        baseOpacity: 0.08,
        hasBeam: false,
      },
    ],
  },
  services: {
    strands: [
      {
        d: "M -80 580 C 340 500, 740 130, 1520 165",
        direction: "ltr",
        baseOpacity: 0.13,
        hasBeam: true,
        beamDash: "220 1300",
        duration: "7.6s",
        delay: "0.4s",
      },
      {
        d: "M -80 635 C 370 555, 770 190, 1520 225",
        direction: "ltr",
        isDashedGuide: true,
        baseOpacity: 0.09,
        hasBeam: false,
      },
      {
        d: "M 1520 530 C 1040 620, 480 270, -80 340",
        direction: "rtl",
        baseOpacity: 0.12,
        hasBeam: true,
        beamDash: "200 1320",
        duration: "8.8s",
        delay: "2.6s",
      },
    ],
  },
  statistics: {
    strands: [
      {
        d: "M -80 145 C 440 310, 920 50, 1520 220",
        direction: "ltr",
        baseOpacity: 0.15,
        hasBeam: true,
        beamDash: "220 1300",
        duration: "7.4s",
        delay: "1s",
      },
      {
        d: "M 1520 580 C 980 440, 440 660, -80 505",
        direction: "rtl",
        baseOpacity: 0.14,
        hasBeam: true,
        beamDash: "210 1310",
        duration: "8.2s",
        delay: "3.4s",
      },
      {
        d: "M -80 195 C 460 355, 940 100, 1520 270",
        direction: "ltr",
        isDashedGuide: true,
        baseOpacity: 0.1,
        hasBeam: false,
      },
    ],
  },
  work: {
    strands: [
      {
        d: "M -80 270 C 360 80, 940 540, 1520 310",
        direction: "ltr",
        baseOpacity: 0.13,
        hasBeam: true,
        beamDash: "230 1290",
        duration: "7.5s",
        delay: "0.5s",
      },
      {
        d: "M 1520 600 C 1020 420, 420 695, -80 535",
        direction: "rtl",
        baseOpacity: 0.11,
        hasBeam: true,
        beamDash: "190 1330",
        duration: "8.9s",
        delay: "2.9s",
      },
    ],
  },
  awards: {
    strands: [
      {
        d: "M -80 250 C 380 110, 1040 400, 1520 230",
        direction: "ltr",
        baseOpacity: 0.15,
        hasBeam: true,
        beamDash: "210 1310",
        duration: "7.2s",
        delay: "1.2s",
      },
      {
        d: "M 1520 495 C 1020 375, 400 595, -80 435",
        direction: "rtl",
        baseOpacity: 0.13,
        hasBeam: true,
        beamDash: "190 1330",
        duration: "8.5s",
        delay: "3.5s",
      },
    ],
  },
  testimonials: {
    strands: [
      {
        d: "M -80 175 C 420 345, 960 105, 1520 310",
        direction: "ltr",
        baseOpacity: 0.13,
        hasBeam: true,
        beamDash: "220 1300",
        duration: "7.6s",
        delay: "0.7s",
      },
      {
        d: "M -80 230 C 450 395, 980 160, 1520 365",
        direction: "ltr",
        isDashedGuide: true,
        baseOpacity: 0.09,
        hasBeam: false,
      },
      {
        d: "M 1520 555 C 1040 650, 460 435, -80 585",
        direction: "rtl",
        baseOpacity: 0.12,
        hasBeam: true,
        beamDash: "200 1320",
        duration: "8.7s",
        delay: "2.8s",
      },
    ],
  },
};

const CARD_WAVE_CONFIGS: Record<
  CardWaveVariant,
  { viewBox: string; width: number; containerClass: string; strands: WaveStrandConfig[] }
> = {
  "card-top": {
    viewBox: "0 0 280 180",
    width: 280,
    containerClass:
      "top-0 right-0 w-64 h-40 opacity-50 group-hover:opacity-85 transition-opacity",
    strands: [
      {
        d: "M 20 -10 C 80 75, 185 35, 295 125",
        direction: "ltr",
        baseOpacity: 0.2,
        hasBeam: true,
        beamDash: "220 1300",
        duration: "5.8s",
        delay: "0s",
      },
      {
        d: "M 65 -10 C 125 60, 210 35, 295 95",
        direction: "ltr",
        isDashedGuide: true,
        baseOpacity: 0.16,
        hasBeam: false,
      },
    ],
  },
  "card-bottom": {
    viewBox: "0 0 360 190",
    width: 360,
    containerClass:
      "bottom-0 right-0 w-80 h-44 opacity-45 group-hover:opacity-80 transition-opacity",
    strands: [
      {
        d: "M -20 165 C 95 75, 220 160, 380 45",
        direction: "ltr",
        baseOpacity: 0.2,
        hasBeam: true,
        beamDash: "220 1300",
        duration: "6.4s",
        delay: "1.1s",
      },
      {
        d: "M 30 195 C 145 110, 250 180, 380 85",
        direction: "ltr",
        isDashedGuide: true,
        baseOpacity: 0.15,
        hasBeam: false,
      },
    ],
  },
  "card-banner": {
    viewBox: "0 0 320 160",
    width: 320,
    containerClass:
      "top-0 right-0 w-72 h-full opacity-45 group-hover:opacity-80 transition-opacity",
    strands: [
      {
        d: "M -10 35 C 95 115, 200 20, 335 100",
        direction: "ltr",
        baseOpacity: 0.2,
        hasBeam: true,
        beamDash: "220 1300",
        duration: "6s",
        delay: "0.6s",
      },
      {
        d: "M 20 75 C 120 140, 215 55, 335 125",
        direction: "ltr",
        isDashedGuide: true,
        baseOpacity: 0.14,
        hasBeam: false,
      },
    ],
  },
};

function sanitizeSvgId(rawId: string): string {
  return rawId.replace(/[^a-zA-Z0-9_-]/g, "");
}

function renderWavePaths(
  strands: WaveStrandConfig[],
  gradLTRId: string,
  gradRTLId: string,
  tone: "light" | "dark" = "light"
) {
  const baseStroke = tone === "dark" ? "#F87171" : "#C62931";
  return strands.map((strand, index) => {
    const gradUrl = strand.direction === "ltr" ? `url(#${gradLTRId})` : `url(#${gradRTLId})`;
    const animStyle = {
      "--wave-duration": strand.duration ?? "7.5s",
      "--wave-delay": strand.delay ?? "0s",
    } as React.CSSProperties;

    return (
      <g key={`${index}-${strand.direction}`}>
        {/* Subtle Base Wave Track */}
        <path
          d={strand.d}
          stroke={baseStroke}
          strokeWidth={strand.isDashedGuide ? 1.2 : 1.5}
          strokeOpacity={tone === "dark" ? Math.min(0.32, strand.baseOpacity * 1.6) : strand.baseOpacity}
          strokeDasharray={strand.isDashedGuide ? "6 6" : undefined}
          vectorEffect="non-scaling-stroke"
          fill="none"
        />

        {/* Flowing Gradient Beam + Soft Halo */}
        {strand.hasBeam && (
          <>
            <path
              d={strand.d}
              stroke="#E24A52"
              strokeWidth={5.5}
              strokeOpacity={0.14}
              strokeLinecap="round"
              pathLength={1000}
              strokeDasharray={strand.beamDash ?? "220 1300"}
              vectorEffect="non-scaling-stroke"
              fill="none"
              className="wave-beam-flow"
              style={animStyle}
            />
            <path
              d={strand.d}
              stroke={gradUrl}
              strokeWidth={2.2}
              strokeLinecap="round"
              pathLength={1000}
              strokeDasharray={strand.beamDash ?? "220 1300"}
              vectorEffect="non-scaling-stroke"
              fill="none"
              className="wave-beam-flow"
              style={animStyle}
            />
          </>
        )}
      </g>
    );
  });
}

export function WaveMotionScope({ children }: { children: React.ReactNode }) {
  const [isPaused, setIsPaused] = useState(false);

  const togglePaused = () => {
    setIsPaused((prev) => !prev);
  };

  return (
    <WaveMotionContext.Provider value={{ isPaused, togglePaused }}>
      <div className="wave-motion-scope" data-wave-paused={isPaused ? "true" : "false"}>
        <style>{`
          @keyframes flowWaveBeam {
            0% {
              stroke-dashoffset: 220;
            }
            100% {
              stroke-dashoffset: -1300;
            }
          }
          .wave-beam-flow {
            display: block;
            animation: flowWaveBeam var(--wave-duration, 7.5s) linear var(--wave-delay, 0s) infinite;
          }
          .wave-motion-scope[data-wave-paused="true"] .wave-beam-flow {
            animation-play-state: paused;
          }
        `}</style>
        {children}
      </div>
    </WaveMotionContext.Provider>
  );
}

export function WaveMotionToggle() {
  const { isPaused, togglePaused } = useContext(WaveMotionContext);

  return (
    <button
      type="button"
      onClick={togglePaused}
      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-white border border-[#E2E8F0] text-xs font-medium text-[#475569] hover:text-[#111729] hover:border-[#C62931]/40 transition-colors shadow-xs"
    >
      {isPaused ? (
        <svg className="w-3.5 h-3.5 fill-current text-[#C62931]" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
      ) : (
        <svg className="w-3.5 h-3.5 fill-current text-[#C62931]" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
        </svg>
      )}
      <span>{isPaused ? "Play background motion" : "Pause background motion"}</span>
    </button>
  );
}

export function SectionWaveBackground({ variant }: { variant: WaveSectionVariant }) {
  const uid = sanitizeSvgId(useId());
  const gradLTRId = `wave-ltr-${uid}`;
  const gradRTLId = `wave-rtl-${uid}`;
  const config = WAVE_CONFIGS[variant];

  return (
    <div
      className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
      style={{ contain: "layout style paint" }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 700"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id={gradLTRId} x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C62931" stopOpacity="0" />
            <stop offset="30%" stopColor="#C62931" stopOpacity="0.65" />
            <stop offset="70%" stopColor="#E24A52" stopOpacity="0.85" />
            <stop offset="92%" stopColor="#FCA5A5" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#C62931" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={gradRTLId} x1="1440" y1="0" x2="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C62931" stopOpacity="0" />
            <stop offset="30%" stopColor="#C62931" stopOpacity="0.65" />
            <stop offset="70%" stopColor="#E24A52" stopOpacity="0.85" />
            <stop offset="92%" stopColor="#FCA5A5" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#C62931" stopOpacity="0" />
          </linearGradient>
        </defs>

        {renderWavePaths(config.strands, gradLTRId, gradRTLId)}
      </svg>
    </div>
  );
}

export function CardWaveAccent({
  variant,
  tone = "light",
}: {
  variant: CardWaveVariant;
  tone?: "light" | "dark";
}) {
  const uid = sanitizeSvgId(useId());
  const gradLTRId = `card-wave-ltr-${uid}`;
  const gradRTLId = `card-wave-rtl-${uid}`;
  const config = CARD_WAVE_CONFIGS[variant];

  return (
    <div
      className={`absolute pointer-events-none select-none overflow-hidden ${config.containerClass}`}
      aria-hidden="true"
    >
      <svg
        viewBox={config.viewBox}
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id={gradLTRId} x1="0" y1="0" x2={config.width} y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C62931" stopOpacity="0" />
            <stop offset="35%" stopColor="#C62931" stopOpacity="0.65" />
            <stop offset="75%" stopColor="#E24A52" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FCA5A5" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id={gradRTLId} x1={config.width} y1="0" x2="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C62931" stopOpacity="0" />
            <stop offset="35%" stopColor="#C62931" stopOpacity="0.65" />
            <stop offset="75%" stopColor="#E24A52" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FCA5A5" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {renderWavePaths(config.strands, gradLTRId, gradRTLId, tone)}
      </svg>
    </div>
  );
}
