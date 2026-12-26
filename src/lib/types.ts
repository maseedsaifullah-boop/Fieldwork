export interface PostFrontmatter {
  title: string;
  slug: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  authorRole: string;
  authorLocation: string;
  topic: 'Engineering' | 'Performance' | 'Typography' | 'Architecture' | 'Craft';
  tags: string[];
  readingTime: string;
  issue: string;
  coverImage?: string;
  coverAlt: string;
  coverCaption?: string;
  coverWidth: number;
  coverHeight: number;
  featured?: boolean;
  visualType?: 'photo' | 'specimen';
}

export interface HeadingItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface PostMeta {
  frontmatter: PostFrontmatter;
  headings: HeadingItem[];
  wordCount: number;
  sourcePath: string;
}

export interface PostDetail extends PostMeta {
  content: string;
  rawSource: string;
}

export interface RelatedEntry {
  post: PostMeta;
  score: number;
  sharedTags: string[];
  sameTopic: boolean;
}
