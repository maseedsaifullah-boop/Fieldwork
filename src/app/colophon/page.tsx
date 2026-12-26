import type {Metadata} from 'next';
import Link from 'next/link';
import {getAllPosts} from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Colophon — Next.js MDX Pipeline & Typography — Fieldwork',
  description:
    'Technical notes on how Fieldwork uses Next.js App Router, MDX compilation, generateStaticParams, generateMetadata, and next/image.',
  alternates: {canonical: '/colophon'},
};

export default function ColophonPage() {
  const posts = getAllPosts();

  const rows = [
    {
      label: 'Framework & routing',
      value:
        'Next.js 15 App Router with dynamic SSG routes (/posts/[slug] and /topics/[topic]) pre-rendered via generateStaticParams.',
    },
    {
      label: 'MDX pipeline',
      value:
        'Real .mdx files in src/content/posts/ parsed with gray-matter and compiled in React Server Components via @mdx-js/mdx with remark-gfm and rehype-slug. @next/mdx is also configured in next.config.mjs.',
    },
    {
      label: 'SEO & metadata',
      value:
        'Server-rendered per-post metadata via generateMetadata() emitting titles, descriptions, canonical links, OpenGraph article tags, Twitter Cards, sitemap.xml, robots.txt, and Schema.org BlogPosting JSON-LD.',
    },
    {
      label: 'Related posts (SSG)',
      value:
        'Pre-computed deterministically on the server from frontmatter tags, topics, author attribution, and publication date—zero runtime database queries.',
    },
    {
      label: 'Image optimization',
      value:
        'Built directly on next/image with AVIF/WebP formats, explicit aspect-ratio framing to prevent CLS, priority loading reserved strictly for hero imagery, and composed fallbacks.',
    },
    {
      label: 'Typography',
      value:
        'Loaded via next/font/google: Fraunces (variable optical serif), Public Sans (body prose and interface), and JetBrains Mono (code and tabular figures).',
    },
    {
      label: 'Current catalog',
      value: `${posts.length} compiled MDX essays discovered from src/content/posts/.`,
    },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-5 pt-10 sm:px-8 sm:pt-14">
      <header className="max-w-2xl">
        <p className="font-mono text-[11.5px] text-accent dark:text-night-accent">
          Colophon
        </p>
        <h1 className="mt-2 font-display text-[clamp(2.25rem,3.8vw,3.1rem)] font-medium leading-[1.09] tracking-[-0.025em] text-ink dark:text-night-ink">
          How this journal is built
        </h1>
        <p className="mt-4 text-[1.03rem] leading-[1.65] text-ink-secondary dark:text-night-secondary">
          Open any essay and click <strong>View MDX source</strong> or{' '}
          <strong>Inspect SEO metadata</strong> in the margin rail to verify the
          raw file and server-rendered <code>generateMetadata()</code> output.
        </p>
      </header>

      <dl className="mt-10 max-w-3xl divide-y divide-rule border-y border-rule dark:divide-night-rule dark:border-night-rule">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-1 gap-1.5 py-5 sm:grid-cols-[200px_1fr] sm:gap-8"
          >
            <dt className="text-[13.5px] font-medium text-ink dark:text-night-ink">
              {row.label}
            </dt>
            <dd className="text-[14.5px] leading-[1.65] text-ink-secondary dark:text-night-secondary">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-10">
        <Link
          href="/"
          className="text-[14px] font-medium text-accent underline underline-offset-4 dark:text-night-accent"
        >
          Return to latest essays
        </Link>
      </div>
    </div>
  );
}
