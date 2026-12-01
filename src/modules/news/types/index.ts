export interface NewsItem {
  id: string | number;
  slug?: string;
  title: string;
  title_zh?: string;
  category: string;
  category_zh?: string;
  date: string;
  excerpt: string;
  excerpt_zh?: string;
  content: string;
  content_zh?: string;
  image: string;
}
