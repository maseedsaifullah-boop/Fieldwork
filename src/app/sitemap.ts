import type {MetadataRoute} from 'next';
import {getAllPosts, getTopicCounts} from '@/lib/posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.APP_URL || 'http://localhost:3000';
  const posts = getAllPosts();
  const topics = getTopicCounts();

  const staticRoutes: MetadataRoute.Sitemap = [
    {url: `${siteUrl}/`, changeFrequency: 'weekly', priority: 1},
    {url: `${siteUrl}/archive`, changeFrequency: 'weekly', priority: 0.8},
    {url: `${siteUrl}/about`, changeFrequency: 'monthly', priority: 0.5},
    {url: `${siteUrl}/colophon`, changeFrequency: 'monthly', priority: 0.5},
  ];

  const topicRoutes: MetadataRoute.Sitemap = topics.map((t) => ({
    url: `${siteUrl}/topics/${t.slug}`,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${siteUrl}/posts/${p.frontmatter.slug}`,
    lastModified: p.frontmatter.updatedAt || p.frontmatter.publishedAt,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  return [...staticRoutes, ...topicRoutes, ...postRoutes];
}
