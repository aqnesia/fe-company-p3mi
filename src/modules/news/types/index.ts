export interface NewsItem {
  id: string | number;
  slug?: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
}
