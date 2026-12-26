import {ArrowLeft, ArrowRight} from 'lucide-react';
import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {OptimizedImage} from '@/components/OptimizedImage';
import {PostCard} from '@/components/PostCard';
import {PostReaderRail} from '@/components/PostReaderRail';
import {formatEditorialDate} from '@/lib/format';
import {renderMdxContent} from '@/lib/mdx';
import {
  getAdjacentPosts,
  getAllSlugs,
  getPostBySlug,
  getRelatedEntries,
} from '@/lib/posts';

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({slug}));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{slug: string}>;
}): Promise<Metadata> {
  const {slug} = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return {
      title: 'Essay Not Found — Fieldwork',
    };
  }

  const fm = post.frontmatter;
  const siteUrl = process.env.APP_URL || 'http://localhost:3000';
  const canonicalUrl = `${siteUrl}/posts/${fm.slug}`;

  return {
    title: fm.seoTitle,
    description: fm.description,
    authors: [{name: fm.author}],
    keywords: fm.tags,
    alternates: {
      canonical: `/posts/${fm.slug}`,
    },
    openGraph: {
      type: 'article',
      url: canonicalUrl,
      title: fm.seoTitle,
      description: fm.description,
      siteName: 'Fieldwork',
      publishedTime: fm.publishedAt,
      ...(fm.updatedAt ? {modifiedTime: fm.updatedAt} : {}),
      authors: [fm.author],
      tags: fm.tags,
      ...(fm.coverImage
        ? {
            images: [
              {
                url: fm.coverImage,
                width: fm.coverWidth,
                height: fm.coverHeight,
                alt: fm.coverAlt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fm.seoTitle,
      description: fm.description,
      ...(fm.coverImage ? {images: [fm.coverImage]} : {}),
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{slug: string}>;
}) {
  const {slug} = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const {frontmatter, content, rawSource, headings, wordCount, sourcePath} = post;
  const mdxNode = await renderMdxContent(content);
  const related = getRelatedEntries(frontmatter.slug);
  const adjacent = getAdjacentPosts(frontmatter.slug);

  const siteUrl = process.env.APP_URL || 'http://localhost:3000';
  const canonicalUrl = `${siteUrl}/posts/${frontmatter.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: frontmatter.title,
    description: frontmatter.description,
    url: canonicalUrl,
    datePublished: frontmatter.publishedAt,
    ...(frontmatter.updatedAt ? {dateModified: frontmatter.updatedAt} : {}),
    author: {
      '@type': 'Person',
      name: frontmatter.author,
      jobTitle: frontmatter.authorRole,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Fieldwork',
    },
    articleSection: frontmatter.topic,
    keywords: frontmatter.tags.join(', '),
    wordCount,
    ...(frontmatter.coverImage
      ? {image: `${siteUrl}${frontmatter.coverImage}`}
      : {}),
  };

  const jsonLdString = JSON.stringify(jsonLd, null, 2);

  return (
    <article className="mx-auto max-w-[1200px] px-5 pt-10 sm:px-8 sm:pt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
      />

      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-2 text-[12.5px] text-ink-muted dark:text-night-muted"
      >
        <Link
          href="/"
          className="transition-colors hover:text-ink dark:hover:text-night-ink"
        >
          Essays
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href={`/topics/${frontmatter.topic.toLowerCase()}`}
          className="transition-colors hover:text-ink dark:hover:text-night-ink"
        >
          {frontmatter.topic}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-mono text-[11.5px] tabular-nums">
          {frontmatter.issue}
        </span>
      </nav>

      <header className="max-w-[780px]">
        <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.025em] text-ink dark:text-night-ink">
          {frontmatter.title}
        </h1>

        <p className="mt-5 max-w-[60ch] text-[1.15rem] leading-[1.6] text-ink-secondary dark:text-night-secondary">
          {frontmatter.excerpt}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5 text-[13px] text-ink-muted dark:border-night-rule dark:text-night-muted">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-medium text-ink dark:text-night-ink">
              {frontmatter.author}
            </span>
            <span aria-hidden="true">·</span>
            <span>{formatEditorialDate(frontmatter.publishedAt)}</span>
            {frontmatter.updatedAt && (
              <>
                <span aria-hidden="true">·</span>
                <span>Updated {formatEditorialDate(frontmatter.updatedAt)}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{frontmatter.readingTime}</span>
          </div>

          <span className="font-mono text-[11.5px] tabular-nums">
            {wordCount.toLocaleString()} words
          </span>
        </div>
      </header>

      {frontmatter.visualType !== 'specimen' && frontmatter.coverImage ? (
        <div className="mt-9 mb-12">
          <OptimizedImage
            src={frontmatter.coverImage}
            alt={frontmatter.coverAlt}
            width={frontmatter.coverWidth}
            height={frontmatter.coverHeight}
            priority
            sizes="(max-width: 1200px) 100vw, 1136px"
            figureLabel="Fig. 1"
            caption={frontmatter.coverCaption}
          />
        </div>
      ) : (
        <div className="mt-8 mb-10 h-px w-full bg-rule dark:bg-night-rule" />
      )}

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,680px)_1fr] lg:gap-16">
        <div className="essay-body min-w-0">
          {mdxNode}

          <div className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-rule pt-6 text-[13px] text-ink-muted dark:border-night-rule dark:text-night-muted">
            <span className="font-medium text-ink dark:text-night-ink">
              Filed under
            </span>
            {frontmatter.tags.map((tag, i) => (
              <span key={tag} className="inline-flex items-center gap-3">
                <Link
                  href={`/archive?tag=${encodeURIComponent(tag)}`}
                  className="transition-colors hover:text-accent dark:hover:text-night-accent"
                >
                  {tag}
                </Link>
                {i < frontmatter.tags.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="text-rule-strong dark:text-night-rule-strong"
                  >
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="mt-8 border border-rule bg-surface/60 p-6 dark:border-night-rule dark:bg-night-surface/60">
            <p className="text-[14px] font-medium text-ink dark:text-night-ink">
              {frontmatter.author}
            </p>
            <p className="mt-0.5 text-[12.5px] text-ink-muted dark:text-night-muted">
              {frontmatter.authorRole} · {frontmatter.authorLocation}
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-ink-secondary dark:text-night-secondary">
              Pre-rendered via Next.js{' '}
              <code className="font-mono text-[12px] text-ink dark:text-night-ink">
                generateStaticParams
              </code>{' '}
              from{' '}
              <code className="font-mono text-[12px] text-ink dark:text-night-ink">
                {sourcePath}
              </code>
              .
            </p>
          </div>
        </div>

        <PostReaderRail
          headings={headings}
          rawSource={rawSource}
          sourcePath={sourcePath}
          frontmatter={frontmatter}
          wordCount={wordCount}
          canonicalUrl={canonicalUrl}
          jsonLdString={jsonLdString}
        />
      </div>

      {(adjacent.previous || adjacent.next) && (
        <nav
          aria-label="Adjacent essays"
          className="mt-16 grid grid-cols-1 gap-8 border-t border-rule pt-8 sm:grid-cols-2 dark:border-night-rule"
        >
          <div>
            {adjacent.previous && (
              <Link
                href={`/posts/${adjacent.previous.frontmatter.slug}`}
                className="group block"
              >
                <span className="inline-flex items-center gap-1.5 text-[12px] text-ink-muted dark:text-night-muted">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous essay</span>
                </span>
                <p className="mt-1.5 font-display text-[1.15rem] font-medium leading-snug text-ink transition-colors group-hover:text-accent dark:text-night-ink dark:group-hover:text-night-accent">
                  {adjacent.previous.frontmatter.title}
                </p>
              </Link>
            )}
          </div>

          <div className="sm:text-right">
            {adjacent.next && (
              <Link
                href={`/posts/${adjacent.next.frontmatter.slug}`}
                className="group block"
              >
                <span className="inline-flex items-center gap-1.5 text-[12px] text-ink-muted sm:justify-end dark:text-night-muted">
                  <span>Next essay</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <p className="mt-1.5 font-display text-[1.15rem] font-medium leading-snug text-ink transition-colors group-hover:text-accent dark:text-night-ink dark:group-hover:text-night-accent">
                  {adjacent.next.frontmatter.title}
                </p>
              </Link>
            )}
          </div>
        </nav>
      )}

      {related.length > 0 && (
        <section
          aria-labelledby="related-heading"
          className="mt-16 border-t border-rule pt-12 dark:border-night-rule"
        >
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2
                id="related-heading"
                className="font-display text-[1.5rem] font-medium tracking-[-0.015em] text-ink dark:text-night-ink"
              >
                Related reading
              </h2>
              <p className="mt-1 text-[13.5px] text-ink-muted dark:text-night-muted">
                Matched statically at build time from shared tags and topic overlap.
              </p>
            </div>
            <Link
              href="/archive"
              className="text-[13px] font-medium text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
            >
              All essays
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
            {related.map((entry) => {
              const reasons: string[] = [];
              if (entry.sameTopic) reasons.push(entry.post.frontmatter.topic);
              if (entry.sharedTags.length > 0) {
                reasons.push(`tags: ${entry.sharedTags.join(', ')}`);
              }
              return (
                <PostCard
                  key={entry.post.frontmatter.slug}
                  post={entry.post}
                  relationNote={
                    reasons.length > 0
                      ? `Related via ${reasons.join(' · ')}`
                      : undefined
                  }
                />
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
}
