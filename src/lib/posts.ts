import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type {
  HeadingItem,
  PostDetail,
  PostFrontmatter,
  PostMeta,
  RelatedEntry,
} from './types';

const POSTS_DIR = path.join(process.cwd(), 'src', 'content', 'posts');

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`'"().,:;!?]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function extractHeadings(markdownBody: string): HeadingItem[] {
  const lines = markdownBody.split(/\r?\n/);
  const headings: HeadingItem[] = [];
  let inCodeFence = false;

  for (const line of lines) {
    if (/^```/.test(line.trim())) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;
    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (match) {
      const level = match[1].length as 2 | 3;
      const text = match[2].replace(/`/g, '').trim();
      headings.push({
        id: slugifyHeading(text),
        text,
        level,
      });
    }
  }
  return headings;
}

function estimateWordCount(markdownBody: string): number {
  const cleaned = markdownBody
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_>`|-]/g, ' ');
  return cleaned.trim().split(/\s+/).filter(Boolean).length;
}

interface InternalStore {
  posts: PostDetail[];
  bySlug: Map<string, PostDetail>;
  relatedGraph: Record<string, RelatedEntry[]>;
}

let cachedStore: InternalStore | null = null;

function toMeta(detail: PostDetail): PostMeta {
  return {
    frontmatter: detail.frontmatter,
    headings: detail.headings,
    wordCount: detail.wordCount,
    sourcePath: detail.sourcePath,
  };
}

function loadStore(): InternalStore {
  // Reuse pre-computed static catalog across renders in production SSG builds
  if (cachedStore && process.env.NODE_ENV === 'production') {
    return cachedStore;
  }

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith('.mdx'));

  const posts: PostDetail[] = files
    .map((file) => {
      const fullPath = path.join(POSTS_DIR, file);
      const rawSource = fs.readFileSync(fullPath, 'utf8');
      const {data, content} = matter(rawSource);
      const frontmatter = data as PostFrontmatter;

      return {
        frontmatter,
        content,
        rawSource,
        headings: extractHeadings(content),
        wordCount: estimateWordCount(content),
        sourcePath: `src/content/posts/${file}`,
      };
    })
    .sort((a, b) =>
      b.frontmatter.publishedAt.localeCompare(a.frontmatter.publishedAt)
    );

  const bySlug = new Map<string, PostDetail>();
  for (const post of posts) {
    bySlug.set(post.frontmatter.slug, post);
  }

  // Deterministic SSG related-posts adjacency graph computed once from frontmatter
  const relatedGraph: Record<string, RelatedEntry[]> = {};
  for (const target of posts) {
    relatedGraph[target.frontmatter.slug] = posts
      .filter((other) => other.frontmatter.slug !== target.frontmatter.slug)
      .map((candidate) => {
        const sharedTags = candidate.frontmatter.tags.filter((tag) =>
          target.frontmatter.tags.includes(tag)
        );
        const sameTopic =
          candidate.frontmatter.topic === target.frontmatter.topic;
        const sameAuthor =
          candidate.frontmatter.author === target.frontmatter.author;
        const score =
          sharedTags.length * 3 + (sameTopic ? 2 : 0) + (sameAuthor ? 0.5 : 0);
        return {
          post: toMeta(candidate),
          score,
          sharedTags,
          sameTopic,
        };
      })
      .sort(
        (a, b) =>
          b.score - a.score ||
          b.post.frontmatter.publishedAt.localeCompare(
            a.post.frontmatter.publishedAt
          )
      )
      .slice(0, 3);
  }

  const store = {posts, bySlug, relatedGraph};
  cachedStore = store;
  return store;
}

export function getAllPosts(): PostMeta[] {
  return loadStore().posts.map(toMeta);
}

export function getAllSlugs(): string[] {
  return loadStore().posts.map((p) => p.frontmatter.slug);
}

export function getPostBySlug(slug: string): PostDetail | undefined {
  return loadStore().bySlug.get(slug);
}

export function getRelatedEntries(slug: string): RelatedEntry[] {
  return loadStore().relatedGraph[slug] ?? [];
}

export function getAdjacentPosts(slug: string): {
  previous: PostMeta | null;
  next: PostMeta | null;
} {
  const posts = loadStore().posts;
  const index = posts.findIndex((p) => p.frontmatter.slug === slug);
  if (index === -1) return {previous: null, next: null};
  return {
    previous: index + 1 < posts.length ? toMeta(posts[index + 1]) : null,
    next: index - 1 >= 0 ? toMeta(posts[index - 1]) : null,
  };
}

export function getPostsByTopic(topicSlug: string): PostMeta[] {
  const normalized = topicSlug.toLowerCase();
  return loadStore()
    .posts.filter((p) => p.frontmatter.topic.toLowerCase() === normalized)
    .map(toMeta);
}

export function getTopicCounts(): {
  topic: PostFrontmatter['topic'];
  slug: string;
  count: number;
}[] {
  const counts = new Map<PostFrontmatter['topic'], number>();
  for (const post of loadStore().posts) {
    const t = post.frontmatter.topic;
    counts.set(t, (counts.get(t) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([topic, count]) => ({
      topic,
      slug: topic.toLowerCase(),
      count,
    }))
    .sort((a, b) => b.count - a.count || a.topic.localeCompare(b.topic));
}

export function getAllTags(): {tag: string; count: number}[] {
  const counts = new Map<string, number>();
  for (const post of loadStore().posts) {
    for (const tag of post.frontmatter.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([tag, count]) => ({tag, count}))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function getTotalReadMinutes(): number {
  return loadStore().posts.reduce((sum, p) => {
    const match = /(\d+)/.exec(p.frontmatter.readingTime);
    return sum + (match ? Number(match[1]) : 5);
  }, 0);
}
