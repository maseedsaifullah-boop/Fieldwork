import {ArrowRight} from 'lucide-react';
import type {Metadata} from 'next';
import Link from 'next/link';
import {NewsletterStrip} from '@/components/NewsletterStrip';
import {OptimizedImage} from '@/components/OptimizedImage';
import {PostCard} from '@/components/PostCard';
import {formatEditorialDate, formatShortDate} from '@/lib/format';
import {getAllPosts, getTopicCounts, getTotalReadMinutes} from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Fieldwork — Essays on Engineering, Typography, and Web Craft',
  description:
    'Read long-form essays on MDX content systems, web performance, typography, static generation, and structured metadata in Fieldwork.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const posts = getAllPosts();
  const lead = posts[0];
  const secondary = posts.slice(1, 4);
  const archiveSlice = posts.slice(4);
  const topics = getTopicCounts();
  const totalMinutes = getTotalReadMinutes();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Fieldwork',
    description:
      'Long-form essays on MDX publishing, web performance, typography, and static site generation.',
    inLanguage: 'en',
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.frontmatter.title,
      datePublished: p.frontmatter.publishedAt,
      author: {'@type': 'Person', name: p.frontmatter.author},
    })),
  };

  if (!lead) {
    return (
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8">
        <p className="text-ink-muted">No essays found in src/content/posts.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
      />

      {/* Tier 1: Lead Essay Split Hero */}
      <section className="pt-10 pb-10 sm:pt-14 sm:pb-12">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center gap-x-2 text-[12.5px] text-ink-muted dark:text-night-muted">
                <span className="font-mono text-[11.5px] text-accent tabular-nums dark:text-night-accent">
                  {lead.frontmatter.issue}
                </span>
                <span aria-hidden="true">·</span>
                <Link
                  href={`/topics/${lead.frontmatter.topic.toLowerCase()}`}
                  className="hover:text-ink dark:hover:text-night-ink"
                >
                  {lead.frontmatter.topic}
                </Link>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {formatEditorialDate(lead.frontmatter.publishedAt)}
                </span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,3.6vw,3.15rem)] font-medium leading-[1.09] tracking-[-0.025em] text-ink dark:text-night-ink">
                <Link
                  href={`/posts/${lead.frontmatter.slug}`}
                  className="transition-colors hover:text-accent dark:hover:text-night-accent"
                >
                  {lead.frontmatter.title}
                </Link>
              </h1>

              <p className="mt-5 max-w-[46ch] text-[1.03rem] leading-[1.68] text-ink-secondary dark:text-night-secondary">
                {lead.frontmatter.excerpt}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5 dark:border-night-rule">
              <div className="text-[13px] text-ink-muted dark:text-night-muted">
                <span className="font-medium text-ink dark:text-night-ink">
                  {lead.frontmatter.author}
                </span>
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                <span className="tabular-nums">
                  {lead.frontmatter.readingTime}
                </span>
              </div>

              <Link
                href={`/posts/${lead.frontmatter.slug}`}
                className="inline-flex items-center gap-2 text-[14px] font-medium text-accent transition-colors hover:text-accent-hover whitespace-nowrap shrink-0 dark:text-night-accent dark:hover:text-night-ink"
              >
                <span>Read essay</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Link
              href={`/posts/${lead.frontmatter.slug}`}
              className="group block h-full"
              aria-label={`Read ${lead.frontmatter.title}`}
            >
              <OptimizedImage
                src={lead.frontmatter.coverImage}
                alt={lead.frontmatter.coverAlt}
                width={lead.frontmatter.coverWidth}
                height={lead.frontmatter.coverHeight}
                priority
                sizes="(max-width: 1024px) 100vw, 700px"
                containerClassName="lg:h-full"
                className="transition-transform duration-300 ease-out group-hover:scale-[1.015]"
              />
            </Link>
          </div>
        </div>

        {/* Full-width hairline index strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-y border-rule py-3.5 text-[12.5px] text-ink-muted dark:border-night-rule dark:text-night-muted">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
            <span>{posts.length} essays published</span>
            <span aria-hidden="true">·</span>
            <span>{totalMinutes} min total reading</span>
            <span aria-hidden="true">·</span>
            <span>Next.js App Router, MDX &amp; static generation</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {topics.map((t) => (
              <Link
                key={t.slug}
                href={`/topics/${t.slug}`}
                className="transition-colors hover:text-ink dark:hover:text-night-ink whitespace-nowrap shrink-0"
              >
                {t.topic}{' '}
                <span className="font-mono text-[11px] tabular-nums opacity-70">
                  {t.count}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tier 2: Selected Essays */}
      <section aria-labelledby="selected-heading" className="py-10 sm:py-12">
        <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-rule pb-3 dark:border-night-rule">
          <h2
            id="selected-heading"
            className="font-display text-[1.45rem] font-medium tracking-[-0.015em] text-ink dark:text-night-ink"
          >
            Selected essays
          </h2>
          <Link
            href="/archive"
            className="text-[13px] font-medium text-ink-muted transition-colors hover:text-ink whitespace-nowrap shrink-0 dark:text-night-muted dark:hover:text-night-ink"
          >
            Browse archive
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
          {secondary.map((post) => (
            <PostCard key={post.frontmatter.slug} post={post} />
          ))}
        </div>
      </section>

      {/* Tier 3: Earlier Archive Ledger */}
      <section aria-labelledby="ledger-heading" className="py-10 sm:py-12">
        <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-rule pb-3 dark:border-night-rule">
          <h2
            id="ledger-heading"
            className="font-display text-[1.45rem] font-medium tracking-[-0.015em] text-ink dark:text-night-ink"
          >
            Earlier notes
          </h2>
          <Link
            href="/colophon"
            className="text-[13px] font-medium text-ink-muted transition-colors hover:text-ink whitespace-nowrap shrink-0 dark:text-night-muted dark:hover:text-night-ink"
          >
            How this blog is built
          </Link>
        </div>

        <div className="divide-y divide-rule border-b border-rule dark:divide-night-rule dark:border-night-rule">
          {archiveSlice.map((post) => (
            <article
              key={post.frontmatter.slug}
              className="group grid grid-cols-1 gap-2 py-6 md:grid-cols-[120px_1fr_140px] md:items-baseline md:gap-8"
            >
              <span className="font-mono text-[12px] text-ink-muted tabular-nums dark:text-night-muted">
                {formatShortDate(post.frontmatter.publishedAt)}
              </span>

              <div>
                <h3 className="font-display text-[1.28rem] font-medium leading-[1.3] tracking-[-0.01em] text-ink dark:text-night-ink">
                  <Link
                    href={`/posts/${post.frontmatter.slug}`}
                    className="transition-colors hover:text-accent dark:hover:text-night-accent"
                  >
                    {post.frontmatter.title}
                  </Link>
                </h3>
                <p className="mt-1.5 max-w-[62ch] text-[14.5px] leading-[1.6] text-ink-muted dark:text-night-muted">
                  {post.frontmatter.excerpt}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-2 text-[12.5px] text-ink-muted md:flex-col md:items-end md:gap-1 dark:text-night-muted">
                <Link
                  href={`/topics/${post.frontmatter.topic.toLowerCase()}`}
                  className="font-medium text-ink-secondary hover:text-accent dark:text-night-secondary dark:hover:text-night-accent"
                >
                  {post.frontmatter.topic}
                </Link>
                <span aria-hidden="true" className="md:hidden">
                  ·
                </span>
                <span className="tabular-nums">
                  {post.frontmatter.readingTime}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <NewsletterStrip />
    </div>
  );
}
