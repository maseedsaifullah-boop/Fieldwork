'use client';

import {Check, Code2, FileSearch, Link2, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import type {HeadingItem, PostFrontmatter} from '@/lib/types';
import {CodeBlock} from './CodeBlock';

interface PostReaderRailProps {
  headings: HeadingItem[];
  rawSource: string;
  sourcePath: string;
  frontmatter: PostFrontmatter;
  wordCount: number;
  canonicalUrl: string;
  jsonLdString: string;
}

export function PostReaderRail({
  headings,
  rawSource,
  sourcePath,
  frontmatter,
  wordCount,
  canonicalUrl,
  jsonLdString,
}: PostReaderRailProps) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState(headings[0]?.id ?? '');
  const [copiedLink, setCopiedLink] = useState(false);
  const [drawerMode, setDrawerMode] = useState<'none' | 'source' | 'seo'>('none');

  useEffect(() => {
    const updateProgress = () => {
      const el = document.documentElement;
      const maxScroll = el.scrollHeight - el.clientHeight;
      if (maxScroll <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, {passive: true});
    window.addEventListener('resize', updateProgress, {passive: true});
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [frontmatter.slug]);

  useEffect(() => {
    if (headings.length === 0) return;
    setActiveId(headings[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {rootMargin: '-18% 0px -70% 0px', threshold: 0}
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerMode('none');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-40 h-[2px] origin-left bg-accent dark:bg-night-accent"
        style={{transform: `scaleX(${progress})`}}
      />

      <aside className="lg:sticky lg:top-10 lg:self-start">
        {headings.length > 0 && (
          <div className="border-t border-rule pt-5 dark:border-night-rule">
            <p className="mb-3 text-[12px] font-medium text-ink dark:text-night-ink">
              In this essay
            </p>
            <nav aria-label="Table of contents">
              <ul className="flex flex-col gap-2">
                {headings.map((heading) => (
                  <li
                    key={heading.id}
                    className={heading.level === 3 ? 'pl-3' : ''}
                  >
                    <a
                      href={`#${heading.id}`}
                      className={`block text-[13px] leading-snug transition-colors ${
                        activeId === heading.id
                          ? 'font-medium text-accent dark:text-night-accent'
                          : 'text-ink-muted hover:text-ink dark:text-night-muted dark:hover:text-night-ink'
                      }`}
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}

        <div className="mt-8 border-t border-rule pt-5 dark:border-night-rule">
          <p className="mb-3 text-[12px] font-medium text-ink dark:text-night-ink">
            Reader tools
          </p>
          <div className="flex flex-col items-start gap-2.5 text-[13px]">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
            >
              {copiedLink ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-accent dark:text-night-accent"
                    aria-hidden="true"
                  />
                  <span>Link copied</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy article link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setDrawerMode('source')}
              className="inline-flex items-center gap-2 text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View MDX source</span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerMode('seo')}
              className="inline-flex items-center gap-2 text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
            >
              <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Inspect SEO metadata</span>
            </button>
          </div>
        </div>
      </aside>

      {drawerMode !== 'none' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            drawerMode === 'source'
              ? 'Raw MDX source file'
              : 'Active SEO metadata'
          }
          className="fixed inset-0 z-50 flex justify-end bg-ink/40 dark:bg-black/65"
          onClick={() => setDrawerMode('none')}
        >
          <div
            className="flex h-full w-full max-w-2xl flex-col border-l border-rule bg-paper dark:border-night-rule dark:bg-night"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-rule px-6 py-4 dark:border-night-rule">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setDrawerMode('source')}
                  className={`text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    drawerMode === 'source'
                      ? 'text-ink underline underline-offset-8 dark:text-night-ink'
                      : 'text-ink-muted hover:text-ink dark:text-night-muted dark:hover:text-night-ink'
                  }`}
                >
                  MDX Source
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerMode('seo')}
                  className={`text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    drawerMode === 'seo'
                      ? 'text-ink underline underline-offset-8 dark:text-night-ink'
                      : 'text-ink-muted hover:text-ink dark:text-night-muted dark:hover:text-night-ink'
                  }`}
                >
                  SEO Metadata
                </button>
              </div>
              <button
                type="button"
                aria-label="Close inspector"
                onClick={() => setDrawerMode('none')}
                className="p-1 text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="code-scroll flex-1 overflow-y-auto px-6 py-5">
              {drawerMode === 'source' ? (
                <div>
                  <p className="mb-3 text-[13px] text-ink-muted dark:text-night-muted">
                    Compiled at build time on the server from{' '}
                    <code className="font-mono text-[12px] text-ink dark:text-night-ink">
                      {sourcePath}
                    </code>
                    .
                  </p>
                  <div className="[&>div]:my-0">
                    <CodeBlock
                      code={rawSource}
                      language="markdown"
                      label={sourcePath}
                    />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  <div>
                    <p className="mb-2 text-[12px] font-medium text-ink dark:text-night-ink">
                      Server-rendered Next.js generateMetadata() output
                    </p>
                    <dl className="divide-y divide-rule border-y border-rule text-[13px] dark:divide-night-rule dark:border-night-rule">
                      <div className="py-3">
                        <dt className="font-mono text-[11px] text-ink-muted dark:text-night-muted">
                          &lt;title&gt; ({frontmatter.seoTitle.length} chars)
                        </dt>
                        <dd className="mt-1 font-medium text-ink dark:text-night-ink">
                          {frontmatter.seoTitle}
                        </dd>
                      </div>
                      <div className="py-3">
                        <dt className="font-mono text-[11px] text-ink-muted dark:text-night-muted">
                          meta[name=&quot;description&quot;] ({frontmatter.description.length} chars)
                        </dt>
                        <dd className="mt-1 text-ink-secondary dark:text-night-secondary">
                          {frontmatter.description}
                        </dd>
                      </div>
                      <div className="py-3">
                        <dt className="font-mono text-[11px] text-ink-muted dark:text-night-muted">
                          link[rel=&quot;canonical&quot;]
                        </dt>
                        <dd className="mt-1 font-mono text-[12px] text-ink-secondary break-all dark:text-night-secondary">
                          {canonicalUrl}
                        </dd>
                      </div>
                      <div className="py-3">
                        <dt className="font-mono text-[11px] text-ink-muted dark:text-night-muted">
                          og:type · author · publishedTime · words
                        </dt>
                        <dd className="mt-1 text-ink-secondary dark:text-night-secondary">
                          article · {frontmatter.author} · {frontmatter.publishedAt} ·{' '}
                          {wordCount.toLocaleString()}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div>
                    <p className="mb-2 text-[12px] font-medium text-ink dark:text-night-ink">
                      Server-injected JSON-LD (Schema.org BlogPosting)
                    </p>
                    <div className="[&>div]:my-0">
                      <CodeBlock
                        language="json"
                        label="application/ld+json"
                        code={jsonLdString}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
