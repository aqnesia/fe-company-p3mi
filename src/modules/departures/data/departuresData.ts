import { fetchFromBackend } from "@/lib/api";
import { PlacementCardItem } from "../types";

export const placementShowcaseData: PlacementCardItem[] = [
  {
    id: "placement-1",
    field: "[Bidang Pekerjaan 01]",
    date: "[Tanggal 01]",
    location: "[Lokasi 01]",
    image: "/images/p3mi-video-first-frame.jpg",
    detailPlaceholder:
      "[Detail Program & Penempatan 01: siapkan deskripsi bidang kerja, jumlah peserta, serta mitra perusahaan tujuan.]",
  },
  {
    id: "placement-2",
    field: "[Bidang Pekerjaan 02]",
    date: "[Tanggal 02]",
    location: "[Lokasi 02]",
    image: "/images/optimized/88bda2231701411228ac9164.avif",
    detailPlaceholder:
      "[Detail Program & Penempatan 02: siapkan deskripsi bidang kerja, jumlah peserta, serta mitra perusahaan tujuan.]",
  },
  {
    id: "placement-3",
    field: "[Bidang Pekerjaan 03]",
    date: "[Tanggal 03]",
    location: "[Lokasi 03]",
    image: "/images/optimized/466951693c8d771f05748c00.webp",
    detailPlaceholder:
      "[Detail Program & Penempatan 03: siapkan deskripsi bidang kerja, jumlah peserta, serta mitra perusahaan tujuan.]",
  },
  {
    id: "placement-4",
    field: "[Bidang Pekerjaan 04]",
    date: "[Tanggal 04]",
    location: "[Lokasi 04]",
    image: "/images/statistic-5-poster.avif",
    detailPlaceholder:
      "[Detail Program & Penempatan 04: siapkan deskripsi bidang kerja, jumlah peserta, serta mitra perusahaan tujuan.]",
  },
  {
    id: "placement-5",
    field: "[Bidang Pekerjaan 05]",
    date: "[Tanggal 05]",
    location: "[Lokasi 05]",
    image: "/images/optimized/3f4e29dfd52c4ce43485abc5.avif",
    detailPlaceholder:
      "[Detail Program & Penempatan 05: siapkan deskripsi bidang kerja, jumlah peserta, serta mitra perusahaan tujuan.]",
  },
  {
    id: "placement-6",
    field: "[Bidang Pekerjaan 06]",
    date: "[Tanggal 06]",
    location: "[Lokasi 06]",
    image: "/images/optimized/8554fbdc594bf316c47c235b.avif",
    detailPlaceholder:
      "[Detail Program & Penempatan 06: siapkan deskripsi bidang kerja, jumlah peserta, serta mitra perusahaan tujuan.]",
  },
  {
    id: "placement-7",
    field: "[Bidang Pekerjaan 07]",
    date: "[Tanggal 07]",
    location: "[Lokasi 07]",
    image: "/images/optimized/632143b39d7d272c71de6455.avif",
    detailPlaceholder:
      "[Detail Program & Penempatan 07: siapkan deskripsi bidang kerja, jumlah peserta, serta mitra perusahaan tujuan.]",
  },
];

interface BackendDeparture {
  id: number;
  field: string;
  date: string;
  location: string;
  image: string;
  detail: string;
  sort_order?: number;
}

export async function getDeparturesList(): Promise<PlacementCardItem[]> {
  const remote = await fetchFromBackend<BackendDeparture[]>("/api/departures");
  if (remote && Array.isArray(remote)) {
    return remote.map((item) => ({
      id: item.id,
      field: item.field,
      date: item.date,
      location: item.location,
      image: item.image,
      detailPlaceholder: item.detail,
      sort_order: item.sort_order,
    }));
  }
  return placementShowcaseData;
}
