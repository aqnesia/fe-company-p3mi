import { fetchFromBackend } from "@/lib/api";
import { Locale } from "@/lib/i18n";
import { PlacementCardItem } from "../types";

export const placementShowcaseData: PlacementCardItem[] = [];

interface BackendDeparture {
  id: number;
  field: string;
  field_zh?: string;
  date: string;
  location: string;
  location_zh?: string;
  image: string;
  detail: string;
  detail_zh?: string;
  sort_order?: number;
}

export async function getDeparturesList(locale: Locale = "en"): Promise<PlacementCardItem[]> {
  const remote = await fetchFromBackend<BackendDeparture[]>("/api/departures");
  if (remote && Array.isArray(remote)) {
    return remote.map((item) => {
      const useZh = locale === "zh-TW";
      return {
        id: item.id,
        field: useZh && item.field_zh?.trim() ? item.field_zh : item.field,
        field_zh: item.field_zh,
        date: item.date,
        location: useZh && item.location_zh?.trim() ? item.location_zh : item.location,
        location_zh: item.location_zh,
        image: item.image,
        detailPlaceholder: useZh && item.detail_zh?.trim() ? item.detail_zh : item.detail,
        detail_zh: item.detail_zh,
        sort_order: item.sort_order,
      };
    });
  }
  return placementShowcaseData;
}
