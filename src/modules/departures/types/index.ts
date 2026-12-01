export interface PlacementCardItem {
  id: string | number;
  field: string;
  field_zh?: string;
  date: string;
  location: string;
  location_zh?: string;
  image: string;
  detailPlaceholder: string;
  detail_zh?: string;
  sort_order?: number;
}
