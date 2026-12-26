import type {Metadata} from 'next';
import {Suspense} from 'react';
import {ArchiveClient} from '@/components/ArchiveClient';
import {getAllPosts, getAllTags, getTopicCounts} from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Archive — All MDX Essays & Notes — Fieldwork',
  description:
    'Browse and search the complete chronological archive of essays on MDX, web performance, typography, and static generation.',
  alternates: {canonical: '/archive'},
};

export default function ArchivePage() {
  const posts = getAllPosts();
  const topics = getTopicCounts();
  const tags = getAllTags();

  return (
    <div className="mx-auto max-w-[1200px] px-5 pt-10 sm:px-8 sm:pt-14">
      <header className="max-w-2xl pb-8">
        <p className="font-mono text-[11.5px] text-accent tabular-nums dark:text-night-accent">
          {posts.length} entries
        </p>
        <h1 className="mt-2 font-display text-[clamp(2.15rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.025em] text-ink dark:text-night-ink">
          Archive
        </h1>
        <p className="mt-3 text-[1.03rem] leading-[1.65] text-ink-secondary dark:text-night-secondary">
          Every published essay indexed chronologically from plain MDX files.
          Filter by topic, search across titles and tags, or reverse the order.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="border-t border-rule py-12 text-sm text-ink-muted dark:border-night-rule dark:text-night-muted">
            Loading archive filters…
          </div>
        }
      >
        <ArchiveClient posts={posts} topics={topics} tags={tags} />
      </Suspense>
    </div>
  );
}
