import Link from 'next/link';
import {PostCard} from '@/components/PostCard';
import {getAllPosts} from '@/lib/posts';

export default function NotFound() {
  const recent = getAllPosts().slice(0, 3);

  return (
    <div className="mx-auto max-w-[1200px] px-5 pt-16 pb-8 sm:px-8">
      <p className="font-mono text-[12px] text-accent tabular-nums dark:text-night-accent">
        404
      </p>
      <h1 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.8rem)] font-medium leading-[1.1] tracking-[-0.02em] text-ink dark:text-night-ink">
        This page is not in the archive
      </h1>
      <p className="mt-3 max-w-lg text-[15.5px] leading-[1.65] text-ink-secondary dark:text-night-secondary">
        The link may have moved or the slug may contain a typo. Return to the
        front page or pick one of the recent essays below.
      </p>
      <div className="mt-6 flex items-center gap-5 text-[14px] font-medium">
        <Link
          href="/"
          className="bg-accent px-4 py-2 text-white transition-colors hover:bg-accent-hover dark:bg-night-accent dark:text-night"
        >
          Front page
        </Link>
        <Link
          href="/archive"
          className="text-ink underline underline-offset-4 hover:text-accent dark:text-night-ink dark:hover:text-night-accent"
        >
          Browse archive
        </Link>
      </div>

      <section className="mt-16 border-t border-rule pt-10 dark:border-night-rule">
        <h2 className="mb-8 font-display text-[1.35rem] font-medium text-ink dark:text-night-ink">
          Recent essays
        </h2>
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
          {recent.map((post) => (
            <PostCard key={post.frontmatter.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
