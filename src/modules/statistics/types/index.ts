export interface AchievementKpiItem {
  id: string | number;
  value: string;
  label: string;
  delta: string;
  sort_order?: number;
}

export interface AchievementTrendPoint {
  id?: string | number;
  year: string;
  dispatched: number;
  partners: number;
  highlight: string;
}

export interface MilestonesOverview {
  kpis: AchievementKpiItem[];
  trends: AchievementTrendPoint[];
}
