import { fetchFromBackend } from "@/lib/api";
import { NewsItem } from "../types";

export const newsData: NewsItem[] = [
  {
    id: "news-1",
    slug: "news-1",
    title: "Pre-Departure Orientation for New Taiwan Placement Batch",
    category: "Training",
    date: "November 2026",
    excerpt:
      "Intensive Mandarin language, workplace safety, and cultural readiness sessions completed ahead of departure to Taiwan.",
    content:
      "PT. AQNESIA MULTI USAHA successfully concluded the pre-departure orientation for our newest batch of Taiwan placement candidates. The program covered Mandarin communication skills, Taiwanese workplace etiquette, occupational safety standards, and living adaptation guidelines to ensure every participant transitions smoothly.",
    image: "/images/p3mi-video-first-frame.jpg",
  },
  {
    id: "news-2",
    slug: "news-2",
    title: "Strengthening Partnerships with Taiwanese Manufacturing Firms",
    category: "Partnership",
    date: "October 2026",
    excerpt:
      "Direct evaluations and interviews with partner enterprises in Taipei and Taichung for skilled worker placements.",
    content:
      "Representatives from partner manufacturing companies in Taiwan visited our training center in Surakarta to conduct direct interviews and skill assessments. This collaboration strengthens long-term placement pathways across formal industrial and skilled workforce schemes.",
    image: "/images/optimized/88bda2231701411228ac9164.avif",
  },
  {
    id: "news-3",
    slug: "news-3",
    title: "Caregiving & Welfare Competency Assessment Update",
    category: "Program",
    date: "September 2026",
    excerpt:
      "Candidates achieved strong pass rates in Mandarin language proficiency and sector-specific practical exams.",
    content:
      "Our latest cohort in the caregiving and welfare tracks completed their sector-specific competency evaluations alongside Mandarin language preparation. Dedicated instructors and structured mock tests helped participants meet partner standards with confidence.",
    image: "/images/optimized/466951693c8d771f05748c00.webp",
  },
  {
    id: "news-4",
    slug: "news-4",
    title: "Ongoing Support & Welfare Monitoring in Taiwan",
    category: "Community",
    date: "August 2026",
    excerpt:
      "Regular check-ins with placed workers and partner agencies to ensure safe, supportive environments.",
    content:
      "Beyond initial placement, our team maintains regular communication with both placed Indonesian workers and partner agencies across Taiwan. Routine follow-ups help address daily needs early and foster lasting, mutually beneficial relationships.",
    image: "/images/statistic-5-poster.avif",
  },
];

export async function getNewsList(): Promise<NewsItem[]> {
  const remote = await fetchFromBackend<NewsItem[]>("/api/news");
  if (remote && Array.isArray(remote)) {
    return remote;
  }
  return newsData;
}

export async function getNewsArticle(idOrSlug: string): Promise<NewsItem | null> {
  const remote = await fetchFromBackend<NewsItem>(`/api/news/${encodeURIComponent(idOrSlug)}`);
  if (remote) {
    return remote;
  }
  return newsData.find((item) => String(item.id) === idOrSlug || item.slug === idOrSlug) ?? null;
}
