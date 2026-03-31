export interface Post {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  category: string;
  coverImage?: string;
}

export interface Category {
  name: string;
  count: number;
}
