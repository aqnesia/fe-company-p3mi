import { AchievementKpiItem, AchievementTrendPoint } from "../types";

export const achievementKpiData: AchievementKpiItem[] = [
  {
    id: "kpi-dispatched",
    value: "180+",
    label: "Workers Dispatched",
    delta: "+42% YoY",
  },
  {
    id: "kpi-placement-rate",
    value: "98%",
    label: "Placement Success Rate",
    delta: "Verified",
  },
  {
    id: "kpi-partners",
    value: "24+",
    label: "Taiwanese Partner Firms",
    delta: "+8 New",
  },
  {
    id: "kpi-sectors",
    value: "6",
    label: "Active Industry Sectors",
    delta: "Formal & Care",
  },
];

export const achievementTrendData: AchievementTrendPoint[] = [
  {
    year: "2023",
    dispatched: 28,
    partners: 6,
    highlight: "Initial Taiwan cohort & Surakarta training center launch",
  },
  {
    year: "2024",
    dispatched: 64,
    partners: 12,
    highlight: "Expanded manufacturing & care tracks with official accreditation",
  },
  {
    year: "2025",
    dispatched: 118,
    partners: 18,
    highlight: "Multi-city placements across Taipei, Taichung & Kaohsiung",
  },
  {
    year: "2026",
    dispatched: 180,
    partners: 24,
    highlight: "Record annual dispatch & direct employer interviews",
  },
];
