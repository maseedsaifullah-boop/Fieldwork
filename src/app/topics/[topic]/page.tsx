import type {Metadata} from 'next';
import Link from 'next/link';
import {PostCard} from '@/components/PostCard';
import {getPostsByTopic, getTopicCounts} from '@/lib/posts';

const TOPIC_DESCRIPTIONS: Record<string, string> = {
  engineering:
    'Durable frontend systems, MDX content modeling, keyboard ergonomics, and maintainable architecture.',
  performance:
    'Layout stability, image loading priority, Core Web Vitals, and keeping editorial pages effortless.',
  typography:
    'Optical sizing, reading measure, dark-mode optical compensation, and calmer editorial hierarchies.',
  architecture:
    'Build-time indexing graphs, static generation patterns, and keeping content pipelines lean.',
  craft:
    'Metadata discipline, editorial structure, and the quiet details readers notice only when they are missing.',
};

export async function generateStaticParams() {
  return getTopicCounts().map((t) => ({topic: t.slug}));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{topic: string}>;
}): Promise<Metadata> {
  const {topic} = await params;
  const normalized = topic.toLowerCase();
  const displayName = normalized.charAt(0).toUpperCase() + normalized.slice(1);
  const description =
    TOPIC_DESCRIPTIONS[normalized] ??
    `Essays filed under ${displayName} in Fieldwork.`;

  return {
    title: `${displayName} Essays — Fieldwork`,
    description,
    alternates: {canonical: `/topics/${normalized}`},
    openGraph: {
      title: `${displayName} Essays — Fieldwork`,
      description,
      type: 'website',
    },
  };
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{topic: string}>;
}) {
  const {topic} = await params;
  const normalized = topic.toLowerCase();
  const topics = getTopicCounts();
  const matching = getPostsByTopic(normalized);
  const displayName =
    matching[0]?.frontmatter.topic ??
    normalized.charAt(0).toUpperCase() + normalized.slice(1);
  const description =
    TOPIC_DESCRIPTIONS[normalized] ??
    `Essays filed under ${displayName} in Fieldwork.`;

  return (
    <div className="mx-auto max-w-[1200px] px-5 pt-10 sm:px-8 sm:pt-14">
      <header className="max-w-2xl pb-8">
        <p className="font-mono text-[11.5px] text-accent tabular-nums dark:text-night-accent">
          Topic · {matching.length} {matching.length === 1 ? 'essay' : 'essays'}
        </p>
        <h1 className="mt-2 font-display text-[clamp(2.15rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.025em] text-ink dark:text-night-ink">
          {displayName}
        </h1>
        <p className="mt-3 text-[1.03rem] leading-[1.65] text-ink-secondary dark:text-night-secondary">
          {description}
        </p>
      </header>

      <nav
        aria-label="Topics"
        className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-rule py-3.5 text-[13.5px] dark:border-night-rule"
      >
        {topics.map((t) => {
          const active = t.slug === normalized;
          return (
            <Link
              key={t.slug}
              href={`/topics/${t.slug}`}
              className={`whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'font-medium text-ink underline decoration-ink/45 underline-offset-[6px] dark:text-night-ink dark:decoration-night-ink/45'
                  : 'text-ink-muted hover:text-ink dark:text-night-muted dark:hover:text-night-ink'
              }`}
            >
              {t.topic}{' '}
              <span className="font-mono text-[11px] tabular-nums opacity-70">
                {t.count}
              </span>
            </Link>
          );
        })}
      </nav>

      {matching.length === 0 ? (
        <div className="py-12">
          <p className="text-ink-secondary dark:text-night-secondary">
            No essays are currently filed under &ldquo;{displayName}&rdquo;.
          </p>
          <Link
            href="/archive"
            className="mt-4 inline-block text-[14px] font-medium text-accent underline underline-offset-4 dark:text-night-accent"
          >
            Browse full archive
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
          {matching.map((post, idx) => (
            <PostCard
              key={post.frontmatter.slug}
              post={post}
              priority={idx === 0}
            />
          ))}
        </div>
      )}
    </div>
  );
}
