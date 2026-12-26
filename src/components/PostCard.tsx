import Link from 'next/link';
import {formatShortDate} from '@/lib/format';
import type {PostMeta} from '@/lib/types';
import {OptimizedImage} from './OptimizedImage';
import {OpticalSpecimenCard} from './OpticalSpecimen';

interface PostCardProps {
  post: PostMeta;
  priority?: boolean;
  relationNote?: string;
}

export function PostCard({post, priority = false, relationNote}: PostCardProps) {
  const {frontmatter} = post;

  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/posts/${frontmatter.slug}`}
        className="block overflow-hidden"
        aria-label={`Read ${frontmatter.title}`}
      >
        {frontmatter.visualType === 'specimen' || !frontmatter.coverImage ? (
          <div className="transition-transform duration-300 ease-out group-hover:scale-[1.015]">
            <OpticalSpecimenCard compact />
          </div>
        ) : (
          <OptimizedImage
            src={frontmatter.coverImage}
            alt={frontmatter.coverAlt}
            width={frontmatter.coverWidth}
            height={frontmatter.coverHeight}
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
            className="transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        )}
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-ink-muted dark:text-night-muted">
          <Link
            href={`/topics/${frontmatter.topic.toLowerCase()}`}
            className="font-medium text-ink-secondary transition-colors hover:text-accent dark:text-night-secondary dark:hover:text-night-accent"
          >
            {frontmatter.topic}
          </Link>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {formatShortDate(frontmatter.publishedAt)}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{frontmatter.readingTime}</span>
        </div>

        <h3 className="mt-2 font-display text-[1.35rem] font-medium leading-[1.24] tracking-[-0.015em] text-ink dark:text-night-ink">
          <Link
            href={`/posts/${frontmatter.slug}`}
            className="transition-colors hover:text-accent dark:hover:text-night-accent"
          >
            {frontmatter.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-[14.5px] leading-[1.6] text-ink-muted dark:text-night-muted">
          {frontmatter.excerpt}
        </p>

        <div className="mt-auto pt-4 text-[12.5px] text-ink-secondary dark:text-night-secondary">
          {relationNote ? (
            <span className="font-mono text-[11px] text-ink-muted dark:text-night-muted">
              {relationNote}
            </span>
          ) : (
            <span>By {frontmatter.author}</span>
          )}
        </div>
      </div>
    </article>
  );
}
