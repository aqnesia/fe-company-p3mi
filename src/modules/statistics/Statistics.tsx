"use client";

import React, { useId, useState } from "react";
import { achievementKpiData, achievementTrendData } from "./data/statisticsData";
import { AchievementKpiItem, AchievementTrendPoint } from "./types";
import { SectionWaveBackground } from "@/components/WaveBackdrop";

type MetricKey = "dispatched" | "partners";

interface StatisticsProps {
  kpis?: AchievementKpiItem[];
  trends?: AchievementTrendPoint[];
}

interface ChartPoint {
  x: number;
  y: number;
  value: number;
  yoy: number | null;
  row: AchievementTrendPoint;
}

function getNiceScale(maxValue: number) {
  const safeMax = Math.max(maxValue, 4);
  const rawStep = (safeMax * 1.1) / 4;
  const step =
    safeMax <= 40
      ? Math.max(2, Math.ceil(rawStep / 2) * 2)
      : Math.max(10, Math.ceil(rawStep / 10) * 10);
  const yMax = step * 4;
  const ticks = [0, step, step * 2, step * 3, yMax];
  return { yMax, ticks };
}

function buildSmoothLinePath(points: ChartPoint[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let path = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midX = (p0.x + p1.x) / 2;
    path += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return path;
}

export default function Statistics({
  kpis = achievementKpiData,
  trends = achievementTrendData,
}: StatisticsProps) {
  const uid = useId().replace(/:/g, "");
  const [activeMetric, setActiveMetric] = useState<MetricKey>("dispatched");
  const [activeIndex, setActiveIndex] = useState<number>(Math.max(0, trends.length - 1));

  const safeIndex = Math.min(activeIndex, Math.max(0, trends.length - 1));
  const activeRow = trends[safeIndex];

  // SVG coordinate system
  const width = 760;
  const height = 288;
  const pad = { top: 48, right: 44, bottom: 40, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const maxVal = Math.max(...trends.map((d) => d[activeMetric]), 1);
  const { yMax, ticks } = getNiceScale(maxVal);

  const points: ChartPoint[] = trends.map((row, idx) => {
    const value = row[activeMetric];
    const prev = idx > 0 ? trends[idx - 1][activeMetric] : 0;
    const yoy = prev > 0 ? Math.round(((value - prev) / prev) * 100) : null;
    const x =
      trends.length > 1
        ? pad.left + (idx / (trends.length - 1)) * plotW
        : pad.left + plotW / 2;
    const y = pad.top + plotH - (value / yMax) * plotH;
    return { x, y, value, yoy, row };
  });

  const linePath = buildSmoothLinePath(points);
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${pad.top + plotH} L ${points[0].x} ${pad.top + plotH} Z`
      : "";

  const activePoint = points[safeIndex];
  const firstVal = trends[0]?.[activeMetric] ?? 0;
  const lastVal = trends[trends.length - 1]?.[activeMetric] ?? 0;
  const overallGrowth =
    firstVal > 0 ? Math.round(((lastVal - firstVal) / firstVal) * 100) : 0;

  const areaGradId = `stats-area-${uid}`;
  const lineGradId = `stats-line-${uid}`;
  const glowFilterId = `stats-glow-${uid}`;

  return (
    <section
      id="statistics"
      className="relative py-20 md:py-28 bg-[#F8FAFC] border-b border-[#E8ECEF] overflow-hidden"
    >
      <SectionWaveBackground variant="statistics" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#111729]">
            Placement Milestones &amp; Growth
          </h2>
          <p className="text-base sm:text-lg text-[#475569] mt-3 leading-relaxed font-normal">
            Annual workforce dispatch progress and Taiwanese industry partner growth.
          </p>
        </div>

        {/* KPI Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {kpis.map((kpi) => (
            <div
              key={kpi.id}
              className="bg-[#F2F5F7] border border-[#E2E8F0]/80 rounded-[24px] p-5 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:border-[#111729]/25 transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[#111729] text-[11px] font-normal">
                  {kpi.delta}
                </span>
              </div>
              <div className="text-3xl sm:text-4xl font-medium tracking-tight text-[#111729] tabular-nums mb-1">
                {kpi.value}
              </div>
              <p className="text-xs sm:text-sm font-normal text-[#111729]/75">
                {kpi.label}
              </p>
            </div>
          ))}
        </div>

        {/* Upgraded Smooth Spline Chart Card */}
        <div className="bg-[#F2F5F7] border border-[#E2E8F0]/80 rounded-[32px] p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
          {/* Top Header & Metric Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E2E8F0] text-xs font-normal text-[#111729] tabular-nums">
                  <span className="w-2 h-2 rounded-full bg-[#C62931]" />
                  +{overallGrowth}% Overall ({trends[0]?.year}–{trends[trends.length - 1]?.year})
                </span>
                {activePoint?.yoy !== null && activePoint && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-[#E2E8F0] text-[#111729] text-xs font-normal tabular-nums">
                    +{activePoint.yoy}% YoY in {activePoint.row.year}
                  </span>
                )}
              </div>

              <h3 className="text-xl sm:text-2xl font-medium text-[#111729] tracking-tight">
                {activeMetric === "dispatched"
                  ? "Annual Dispatched Workers"
                  : "Taiwanese Partner Firms"}
              </h3>
              <p className="text-xs sm:text-sm text-[#111729]/70 mt-1 font-normal">
                Hover or select any year to inspect placement volume and milestone notes.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-4">
              {activeRow && (
                <div className="text-left sm:text-right">
                  <div className="text-2xl sm:text-3xl font-medium tracking-tight text-[#111729] tabular-nums leading-none">
                    {activeRow[activeMetric]}
                    <span className="text-sm font-normal text-[#111729]/65 ml-1.5">
                      {activeMetric === "dispatched" ? "workers" : "partners"}
                    </span>
                  </div>
                  <div className="text-xs text-[#111729]/65 mt-1 font-normal tabular-nums">
                    Selected: {activeRow.year}
                  </div>
                </div>
              )}

              <div
                className="inline-flex p-1 rounded-full bg-white border border-[#E2E8F0]"
                role="group"
                aria-label="Chart metric selector"
              >
                <button
                  type="button"
                  onClick={() => setActiveMetric("dispatched")}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-normal transition-all cursor-pointer ${
                    activeMetric === "dispatched"
                      ? "bg-[#111729] text-white shadow-xs"
                      : "text-[#111729]/65 hover:text-[#111729]"
                  }`}
                >
                  Dispatched
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMetric("partners")}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-normal transition-all cursor-pointer ${
                    activeMetric === "partners"
                      ? "bg-[#111729] text-white shadow-xs"
                      : "text-[#111729]/65 hover:text-[#111729]"
                  }`}
                >
                  Partners
                </button>
              </div>
            </div>
          </div>

          {/* Chart Canvas */}
          <div className="bg-white border border-[#E2E8F0]/90 rounded-[24px] p-4 sm:p-6 mb-5">
            <div className="w-full overflow-hidden">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="w-full h-auto select-none overflow-visible"
                role="img"
                aria-label={
                  activeMetric === "dispatched"
                    ? "Annual dispatched workers trend chart"
                    : "Taiwanese partner firms growth chart"
                }
              >
                <defs>
                  <linearGradient id={areaGradId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C62931" stopOpacity="0.22" />
                    <stop offset="55%" stopColor="#E24A52" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#C62931" stopOpacity="0" />
                  </linearGradient>

                  <linearGradient id={lineGradId} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#E24A52" />
                    <stop offset="50%" stopColor="#C62931" />
                    <stop offset="100%" stopColor="#9E1F26" />
                  </linearGradient>

                  <filter id={glowFilterId} x="-10%" y="-20%" width="120%" height="150%">
                    <feDropShadow
                      dx="0"
                      dy="6"
                      stdDeviation="5"
                      floodColor="#C62931"
                      floodOpacity="0.22"
                    />
                  </filter>
                </defs>

                {/* Horizontal Grid Lines & Y-Axis Labels */}
                {ticks.map((tick) => {
                  const y = pad.top + plotH - (tick / yMax) * plotH;
                  return (
                    <g key={tick}>
                      <line
                        x1={pad.left}
                        y1={y}
                        x2={width - pad.right}
                        y2={y}
                        stroke={tick === 0 ? "#CBD5E1" : "#E2E8F0"}
                        strokeWidth={tick === 0 ? 1.25 : 1}
                        strokeDasharray={tick === 0 ? undefined : "4 4"}
                      />
                      <text
                        x={pad.left - 12}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-[#64748B] text-[11px] font-normal tabular-nums"
                      >
                        {tick}
                      </text>
                    </g>
                  );
                })}

                {/* Active Column Highlight Band */}
                {activePoint && (
                  <g>
                    <rect
                      x={activePoint.x - 36}
                      y={pad.top}
                      width={72}
                      height={plotH}
                      rx={14}
                      fill="#C62931"
                      fillOpacity={0.04}
                    />
                    <line
                      x1={activePoint.x}
                      y1={pad.top}
                      x2={activePoint.x}
                      y2={pad.top + plotH}
                      stroke="#C62931"
                      strokeOpacity={0.35}
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                    />
                  </g>
                )}

                {/* Area & Smooth Spline Line */}
                {areaPath && <path d={areaPath} fill={`url(#${areaGradId})`} />}
                {linePath && (
                  <path
                    d={linePath}
                    fill="none"
                    stroke={`url(#${lineGradId})`}
                    strokeWidth={3.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter={`url(#${glowFilterId})`}
                  />
                )}

                {/* Data Points, Labels & Wide Interactive Hit Zones */}
                {points.map((pt, idx) => {
                  const isActive = idx === safeIndex;
                  const colWidth = trends.length > 1 ? plotW / trends.length : plotW;

                  return (
                    <g
                      key={pt.row.year}
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                    >
                      {/* Wide invisible hit column for effortless hover */}
                      <rect
                        x={pt.x - colWidth / 2}
                        y={pad.top - 16}
                        width={colWidth}
                        height={plotH + 52}
                        fill="transparent"
                      />

                      {/* Active Outer Halo */}
                      {isActive && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={14}
                          fill="#C62931"
                          fillOpacity={0.14}
                        />
                      )}

                      {/* Node Circle */}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 7 : 5}
                        fill={isActive ? "#C62931" : "#FFFFFF"}
                        stroke={isActive ? "#FFFFFF" : "#C62931"}
                        strokeWidth={isActive ? 3 : 2.5}
                      />

                      {/* Floating Value Pill on Active Point / Clean Label on Inactive */}
                      {isActive ? (
                        <g transform={`translate(${pt.x}, ${pt.y - 24})`}>
                          <rect
                            x={-34}
                            y={-15}
                            width={68}
                            height={24}
                            rx={12}
                            fill="#111729"
                          />
                          <text
                            x={0}
                            y={1}
                            textAnchor="middle"
                            className="fill-white text-[12px] font-medium tabular-nums"
                          >
                            {pt.value}
                            {pt.yoy !== null ? ` (+${pt.yoy}%)` : ""}
                          </text>
                        </g>
                      ) : (
                        <text
                          x={pt.x}
                          y={pt.y - 14}
                          textAnchor="middle"
                          className="fill-[#475569] text-[12px] font-medium tabular-nums"
                        >
                          {pt.value}
                        </text>
                      )}

                      {/* X-Axis Year Label */}
                      <text
                        x={pt.x}
                        y={pad.top + plotH + 26}
                        textAnchor="middle"
                        className={`text-[13px] tabular-nums transition-colors ${
                          isActive
                            ? "fill-[#111729] font-medium"
                            : "fill-[#64748B] font-normal"
                        }`}
                      >
                        {pt.row.year}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Synced Milestone Year Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {points.map((pt, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={pt.row.year}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                    isActive
                      ? "bg-white text-[#111729] border-[#C62931]/60 ring-1 ring-[#C62931]/15 shadow-sm"
                      : "bg-white/60 text-[#111729] border-[#E2E8F0] hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`text-xs font-medium tabular-nums px-2.5 py-0.5 rounded-full border ${
                        isActive
                          ? "bg-[#F2F5F7] text-[#111729] border-[#C62931]/35"
                          : "bg-[#F2F5F7] text-[#111729] border-[#E2E8F0]"
                      }`}
                    >
                      {pt.row.year}
                    </span>
                    <span className="text-[11px] font-normal tabular-nums text-[#111729]">
                      {pt.yoy !== null ? `+${pt.yoy}% YoY` : "Baseline"}
                    </span>
                  </div>

                  <div className="text-sm font-medium tabular-nums text-[#111729] mb-1">
                    {pt.row.dispatched} workers · {pt.row.partners} partners
                  </div>

                  <p className="text-xs leading-relaxed line-clamp-2 font-normal text-[#111729]/70">
                    {pt.row.highlight}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
