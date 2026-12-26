'use client';

import {Check} from 'lucide-react';
import {useState} from 'react';
import {CodeBlock} from './CodeBlock';

export function CodeComparison({
  title,
  beforeLabel = 'Before',
  afterLabel = 'After',
  beforeCode,
  afterCode,
  language = 'tsx',
}: {
  title?: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeCode: string;
  afterCode: string;
  language?: string;
}) {
  const [tab, setTab] = useState<'after' | 'before'>('after');

  return (
    <div className="my-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        {title && (
          <p className="text-sm font-medium text-ink dark:text-night-ink">
            {title}
          </p>
        )}
        <div
          role="tablist"
          aria-label={title ?? 'Code comparison'}
          className="inline-flex items-center gap-1 rounded-md bg-surface p-1 dark:bg-night-surface"
        >
          <button
            role="tab"
            type="button"
            aria-selected={tab === 'before'}
            onClick={() => setTab('before')}
            className={`rounded px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              tab === 'before'
                ? 'bg-paper text-ink shadow-xs dark:bg-night dark:text-night-ink'
                : 'text-ink-muted hover:text-ink dark:text-night-muted dark:hover:text-night-ink'
            }`}
          >
            {beforeLabel}
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={tab === 'after'}
            onClick={() => setTab('after')}
            className={`rounded px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              tab === 'after'
                ? 'bg-paper text-ink shadow-xs dark:bg-night dark:text-night-ink'
                : 'text-ink-muted hover:text-ink dark:text-night-muted dark:hover:text-night-ink'
            }`}
          >
            {afterLabel}
          </button>
        </div>
      </div>

      <div className="[&>div]:my-0">
        <CodeBlock
          code={tab === 'before' ? beforeCode : afterCode}
          language={language}
          label={tab === 'before' ? beforeLabel : afterLabel}
        />
      </div>
    </div>
  );
}

export function LiveChecklist({title, items}: {title: string; items: string[]}) {
  const [checked, setChecked] = useState<boolean[]>(() =>
    items.map(() => false)
  );
  const completedCount = checked.filter(Boolean).length;

  const toggle = (index: number) => {
    setChecked((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  return (
    <div className="my-8 border border-rule p-6 dark:border-night-rule">
      <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-rule pb-3 dark:border-night-rule">
        <p className="text-sm font-medium text-ink dark:text-night-ink">
          {title}
        </p>
        <span className="font-mono text-[11px] text-ink-muted tabular-nums whitespace-nowrap shrink-0 dark:text-night-muted">
          {completedCount} of {items.length} checked
        </span>
      </div>

      <ul className="flex flex-col gap-3">
        {items.map((item, idx) => (
          <li key={idx}>
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="group flex w-full items-start gap-3 text-left text-[15px] leading-[1.55] transition-colors"
            >
              <span
                aria-hidden="true"
                className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center border transition-colors ${
                  checked[idx]
                    ? 'border-accent bg-accent text-white dark:border-night-accent dark:bg-night-accent dark:text-night'
                    : 'border-rule-strong bg-paper group-hover:border-ink dark:border-night-rule-strong dark:bg-night dark:group-hover:border-night-ink'
                }`}
              >
                {checked[idx] && <Check className="h-3 w-3" strokeWidth={2.5} />}
              </span>
              <span
                className={
                  checked[idx]
                    ? 'text-ink-muted line-through dark:text-night-muted'
                    : 'text-ink-secondary dark:text-night-secondary'
                }
              >
                {item}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
