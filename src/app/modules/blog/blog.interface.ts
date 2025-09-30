
export interface IBlog {
  title: string;
  slug: string;
  content: string;
  thumbnail?: string;
  tags: string[];
  status: "draft" | "published";
  categories?: string[];
  meta: {
    views: number;
    readTime: number; 
    seoTitle?: string;
    seoDescription?: string;
    seoKeywords?: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}


