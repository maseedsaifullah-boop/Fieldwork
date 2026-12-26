'use client';

import {Search, X} from 'lucide-react';
import Link from 'next/link';
import {useRouter, useSearchParams} from 'next/navigation';
import {useMemo, useState} from 'react';
import {formatShortDate} from '@/lib/format';
import type {PostMeta} from '@/lib/types';

interface ArchiveClientProps {
  posts: PostMeta[];
  topics: {topic: string; slug: string; count: number}[];
  tags: {tag: string; count: number}[];
}

export function ArchiveClient({posts, topics, tags}: ArchiveClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTag = searchParams.get('tag') ?? '';

  const [query, setQuery] = useState('');
  const [activeTopic, setActiveTopic] = useState('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = posts.filter((post) => {
      const fm = post.frontmatter;
      if (activeTopic !== 'all' && fm.topic.toLowerCase() !== activeTopic) {
        return false;
      }
      if (initialTag && !fm.tags.includes(initialTag)) {
        return false;
      }
      if (!q) return true;
      return (
        fm.title.toLowerCase().includes(q) ||
        fm.excerpt.toLowerCase().includes(q) ||
        fm.author.toLowerCase().includes(q) ||
        fm.topic.toLowerCase().includes(q) ||
        fm.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    return sortOrder === 'newest' ? list : [...list].reverse();
  }, [posts, activeTopic, initialTag, query, sortOrder]);

  const setTagParam = (tag: string | null) => {
    if (!tag) {
      router.replace('/archive');
    } else {
      router.replace(`/archive?tag=${encodeURIComponent(tag)}`);
    }
  };

  const clearFilters = () => {
    setQuery('');
    setActiveTopic('all');
    if (initialTag) setTagParam(null);
  };

  return (
    <>
      <div className="flex flex-col gap-4 border-y border-rule py-5 lg:flex-row lg:items-center lg:justify-between dark:border-night-rule">
        <div
          role="tablist"
          aria-label="Filter essays by topic"
          className="flex flex-wrap items-center gap-1 rounded-md bg-surface p-1 dark:bg-night-surface"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTopic === 'all'}
            onClick={() => setActiveTopic('all')}
            className={`rounded px-3 py-1.5 text-[12.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTopic === 'all'
                ? 'bg-paper text-ink shadow-xs dark:bg-night dark:text-night-ink'
                : 'text-ink-muted hover:text-ink dark:text-night-muted dark:hover:text-night-ink'
            }`}
          >
            All
          </button>
          {topics.map((t) => (
            <button
              key={t.slug}
              type="button"
              role="tab"
              aria-selected={activeTopic === t.slug}
              onClick={() => setActiveTopic(t.slug)}
              className={`rounded px-3 py-1.5 text-[12.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTopic === t.slug
                  ? 'bg-paper text-ink shadow-xs dark:bg-night dark:text-night-ink'
                  : 'text-ink-muted hover:text-ink dark:text-night-muted dark:hover:text-night-ink'
              }`}
            >
              {t.topic}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64 sm:flex-initial">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted dark:text-night-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search essays or tags"
              aria-label="Search essays or tags"
              className="w-full border border-rule-strong bg-paper py-2 pl-9 pr-3 text-[13.5px] text-ink placeholder:text-ink-muted/75 focus:border-accent focus:outline-none dark:border-night-rule-strong dark:bg-night dark:text-night-ink dark:placeholder:text-night-muted/75 dark:focus:border-night-accent"
            />
          </div>

          <button
            type="button"
            onClick={() =>
              setSortOrder((prev) => (prev === 'newest' ? 'oldest' : 'newest'))
            }
            className="border border-rule-strong bg-paper px-3.5 py-2 text-[12.5px] font-medium text-ink transition-colors hover:bg-surface whitespace-nowrap shrink-0 dark:border-night-rule-strong dark:bg-night dark:text-night-ink dark:hover:bg-night-surface"
          >
            {sortOrder === 'newest' ? 'Newest first' : 'Oldest first'}
          </button>
        </div>
      </div>

      {initialTag && (
        <div className="mt-4 flex items-center gap-3 text-[13px] text-ink-secondary dark:text-night-secondary">
          <span>
            Filtering by tag:{' '}
            <strong className="font-mono font-medium text-ink dark:text-night-ink">
              {initialTag}
            </strong>
          </span>
          <button
            type="button"
            onClick={() => setTagParam(null)}
            className="inline-flex items-center gap-1 text-ink-muted underline underline-offset-4 hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear tag</span>
          </button>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-display text-xl text-ink dark:text-night-ink">
            No matching essays
          </p>
          <p className="mt-2 text-[14px] text-ink-muted dark:text-night-muted">
            Try clearing your search term or switching back to all topics.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 border border-rule-strong px-4 py-2 text-[13px] font-medium text-ink hover:bg-surface dark:border-night-rule-strong dark:text-night-ink dark:hover:bg-night-surface"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-rule border-b border-rule dark:divide-night-rule dark:border-night-rule">
          {filtered.map((post) => {
            const fm = post.frontmatter;
            return (
              <article
                key={fm.slug}
                className="group grid grid-cols-1 gap-2 py-6 md:grid-cols-[120px_1fr_160px] md:items-baseline md:gap-8"
              >
                <span className="font-mono text-[12px] text-ink-muted tabular-nums dark:text-night-muted">
                  {formatShortDate(fm.publishedAt)}
                </span>

                <div>
                  <h2 className="font-display text-[1.32rem] font-medium leading-[1.3] tracking-[-0.01em] text-ink dark:text-night-ink">
                    <Link
                      href={`/posts/${fm.slug}`}
                      className="transition-colors hover:text-accent dark:hover:text-night-accent"
                    >
                      {fm.title}
                    </Link>
                  </h2>
                  <p className="mt-1.5 max-w-[64ch] text-[14.5px] leading-[1.6] text-ink-muted dark:text-night-muted">
                    {fm.excerpt}
                  </p>
                  <p className="mt-2 text-[12px] text-ink-muted dark:text-night-muted">
                    {fm.author}
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span className="font-mono text-[11px]">{fm.issue}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-2 text-[12.5px] text-ink-muted md:flex-col md:items-end md:gap-1 dark:text-night-muted">
                  <Link
                    href={`/topics/${fm.topic.toLowerCase()}`}
                    className="font-medium text-ink-secondary hover:text-accent dark:text-night-secondary dark:hover:text-night-accent"
                  >
                    {fm.topic}
                  </Link>
                  <span aria-hidden="true" className="md:hidden">
                    ·
                  </span>
                  <span className="tabular-nums">{fm.readingTime}</span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <section className="mt-12 pt-4">
        <h2 className="text-[13px] font-medium text-ink dark:text-night-ink">
          Browse by tag
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-ink-muted dark:text-night-muted">
          {tags.map((entry) => (
            <button
              key={entry.tag}
              type="button"
              onClick={() => setTagParam(entry.tag)}
              className={`transition-colors hover:text-ink dark:hover:text-night-ink ${
                initialTag === entry.tag
                  ? 'font-medium text-accent underline underline-offset-4 dark:text-night-accent'
                  : ''
              }`}
            >
              {entry.tag}{' '}
              <span className="font-mono text-[11px] tabular-nums opacity-70">
                {entry.count}
              </span>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
