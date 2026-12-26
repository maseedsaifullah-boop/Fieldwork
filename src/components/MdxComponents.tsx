import {Link2} from 'lucide-react';
import {
  isValidElement,
  type ComponentPropsWithoutRef,
  type ComponentType,
  type ReactNode,
} from 'react';
import {CodeBlock} from './CodeBlock';
import {CodeComparison, LiveChecklist} from './MdxInteractive';
import {OptimizedImage} from './OptimizedImage';
import {InteractiveOpticalSpecimen} from './OpticalSpecimen';

function Callout({
  title,
  type = 'note',
  children,
}: {
  title?: string;
  type?: 'note' | 'tip' | 'warning';
  children: ReactNode;
}) {
  const label =
    type === 'tip' ? 'Practice note' : type === 'warning' ? 'Caution' : 'Note';

  return (
    <aside className="my-8 border border-rule bg-surface/70 px-6 py-5 dark:border-night-rule dark:bg-night-surface/70">
      <div className="mb-1.5 flex items-center gap-2 text-[12px] font-medium text-ink dark:text-night-ink">
        <span className="font-mono text-[11px] text-accent dark:text-night-accent">
          {label}
        </span>
        {title && (
          <>
            <span
              aria-hidden="true"
              className="text-rule-strong dark:text-night-rule-strong"
            >
              ·
            </span>
            <span>{title}</span>
          </>
        )}
      </div>
      <div className="text-[15px] leading-[1.68] text-ink-secondary dark:text-night-secondary [&>p]:m-0">
        {children}
      </div>
    </aside>
  );
}

interface BenchmarkDatum {
  label: string;
  value: number;
  note?: string;
}

function PerformanceChart({
  title,
  subtitle,
  unit = 'ms',
  data,
}: {
  title: string;
  subtitle?: string;
  unit?: string;
  data: BenchmarkDatum[];
}) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <figure className="my-8 border border-rule bg-paper p-6 dark:border-night-rule dark:bg-night-surface/40">
      <div className="mb-5">
        <p className="text-sm font-medium text-ink dark:text-night-ink">
          {title}
        </p>
        {subtitle && (
          <p className="mt-1 text-xs leading-relaxed text-ink-muted dark:text-night-muted">
            {subtitle}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4">
        {data.map((item, idx) => {
          const pct = Math.max(4, Math.round((item.value / maxVal) * 100));
          const isBest =
            item.value === Math.min(...data.map((d) => d.value)) &&
            data.length > 1;
          return (
            <div
              key={idx}
              className="grid grid-cols-1 gap-1.5 sm:grid-cols-[180px_1fr_76px] sm:items-center sm:gap-4"
            >
              <div className="flex flex-col">
                <span className="text-[13px] font-medium text-ink dark:text-night-ink">
                  {item.label}
                </span>
                {item.note && (
                  <span className="text-[11px] text-ink-muted dark:text-night-muted">
                    {item.note}
                  </span>
                )}
              </div>

              <div className="h-2.5 w-full bg-surface dark:bg-night-surface">
                <div
                  className={`h-full transition-all duration-300 ${
                    isBest
                      ? 'bg-accent dark:bg-night-accent'
                      : 'bg-ink/30 dark:bg-night-ink/30'
                  }`}
                  style={{width: `${pct}%`}}
                />
              </div>

              <span className="font-mono text-xs text-ink-secondary tabular-nums sm:text-right dark:text-night-secondary">
                {item.value.toLocaleString()} {unit}
              </span>
            </div>
          );
        })}
      </div>
    </figure>
  );
}

function HeadingAnchor({id}: {id?: string}) {
  if (!id) return null;
  return (
    <a
      href={`#${id}`}
      aria-label="Link to this section"
      className="ml-2 inline-flex align-middle text-ink-muted opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100 hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
    >
      <Link2 className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

export const mdxComponents: Record<string, ComponentType<any>> = {
  h2: ({id, children, ...props}: ComponentPropsWithoutRef<'h2'>) => (
    <h2
      id={id}
      className="group mt-12 mb-4 scroll-mt-24 font-display text-[1.7rem] font-medium leading-[1.2] tracking-[-0.015em] text-ink dark:text-night-ink"
      {...props}
    >
      {children}
      <HeadingAnchor id={id} />
    </h2>
  ),
  h3: ({id, children, ...props}: ComponentPropsWithoutRef<'h3'>) => (
    <h3
      id={id}
      className="group mt-8 mb-3 scroll-mt-24 text-[1.15rem] font-semibold leading-[1.35] text-ink dark:text-night-ink"
      {...props}
    >
      {children}
      <HeadingAnchor id={id} />
    </h3>
  ),
  p: ({children, ...props}: ComponentPropsWithoutRef<'p'>) => (
    <p
      className="my-5 text-[1.05rem] leading-[1.75] text-ink-secondary dark:text-night-secondary"
      {...props}
    >
      {children}
    </p>
  ),
  ul: ({children, ...props}: ComponentPropsWithoutRef<'ul'>) => (
    <ul
      className="my-5 list-disc space-y-2.5 pl-6 text-[1.03rem] leading-[1.7] text-ink-secondary marker:text-ink-muted dark:text-night-secondary dark:marker:text-night-muted"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({children, ...props}: ComponentPropsWithoutRef<'ol'>) => (
    <ol
      className="my-5 list-decimal space-y-2.5 pl-6 text-[1.03rem] leading-[1.7] text-ink-secondary marker:font-mono marker:text-[0.88em] marker:text-ink-muted dark:text-night-secondary dark:marker:text-night-muted"
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({children, ...props}: ComponentPropsWithoutRef<'li'>) => (
    <li className="pl-1" {...props}>
      {children}
    </li>
  ),
  strong: ({children, ...props}: ComponentPropsWithoutRef<'strong'>) => (
    <strong className="font-semibold text-ink dark:text-night-ink" {...props}>
      {children}
    </strong>
  ),
  a: ({href, children, ...props}: ComponentPropsWithoutRef<'a'>) => (
    <a
      href={href}
      className="editorial-link text-accent dark:text-night-accent"
      {...(href?.startsWith('http')
        ? {target: '_blank', rel: 'noopener noreferrer'}
        : {})}
      {...props}
    >
      {children}
    </a>
  ),
  blockquote: ({children, ...props}: ComponentPropsWithoutRef<'blockquote'>) => (
    <blockquote
      className="my-10 border-y border-rule py-7 text-center font-display text-[1.4rem] font-normal italic leading-[1.4] tracking-[-0.01em] text-ink dark:border-night-rule dark:text-night-ink [&>p]:m-0 [&>p]:font-display [&>p]:text-[1.4rem] [&>p]:italic [&>p]:leading-[1.42] [&>p]:text-ink dark:[&>p]:text-night-ink"
      {...props}
    >
      {children}
    </blockquote>
  ),
  hr: () => (
    <hr className="my-12 border-0 border-t border-rule dark:border-night-rule" />
  ),
  code: ({children, className, ...props}: ComponentPropsWithoutRef<'code'>) => {
    const isBlock = Boolean(className && className.includes('language-'));
    if (isBlock) {
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    }
    return (
      <code
        className="rounded-[3px] bg-surface px-1.5 py-0.5 font-mono text-[0.86em] text-ink dark:bg-night-surface dark:text-night-ink"
        {...props}
      >
        {children}
      </code>
    );
  },
  pre: ({children}: ComponentPropsWithoutRef<'pre'>) => {
    if (isValidElement<{className?: string; children?: ReactNode}>(children)) {
      const className = children.props.className ?? '';
      const match = /language-([\w-]+)/.exec(className);
      const language = match ? match[1] : 'text';
      const rawCode =
        typeof children.props.children === 'string'
          ? children.props.children
          : String(children.props.children ?? '');
      return <CodeBlock code={rawCode} language={language} />;
    }
    return <pre>{children}</pre>;
  },
  table: ({children, ...props}: ComponentPropsWithoutRef<'table'>) => (
    <div className="my-8 overflow-x-auto">
      <table
        className="w-full min-w-[480px] border-collapse text-left text-[14px] tabular-nums"
        {...props}
      >
        {children}
      </table>
    </div>
  ),
  thead: ({children, ...props}: ComponentPropsWithoutRef<'thead'>) => (
    <thead
      className="border-b border-ink/20 text-[12px] font-medium text-ink dark:border-night-ink/25 dark:text-night-ink"
      {...props}
    >
      {children}
    </thead>
  ),
  th: ({children, ...props}: ComponentPropsWithoutRef<'th'>) => (
    <th className="py-2.5 pr-4 font-semibold" {...props}>
      {children}
    </th>
  ),
  tbody: ({children, ...props}: ComponentPropsWithoutRef<'tbody'>) => (
    <tbody
      className="divide-y divide-rule text-ink-secondary dark:divide-night-rule dark:text-night-secondary"
      {...props}
    >
      {children}
    </tbody>
  ),
  td: ({children, ...props}: ComponentPropsWithoutRef<'td'>) => (
    <td className="py-3 pr-4 align-top leading-relaxed" {...props}>
      {children}
    </td>
  ),
  img: ({src, alt}: ComponentPropsWithoutRef<'img'>) => (
    <div className="my-8">
      <OptimizedImage
        src={typeof src === 'string' ? src : undefined}
        alt={alt ?? ''}
        width={1200}
        height={800}
        caption={alt}
      />
    </div>
  ),
  Callout,
  CodeComparison,
  PerformanceChart,
  OpticalSpecimen: InteractiveOpticalSpecimen,
  LiveChecklist,
};
