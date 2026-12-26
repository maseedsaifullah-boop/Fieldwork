'use client';

import {useState} from 'react';

interface SpecimenCardProps {
  compact?: boolean;
}

export function OpticalSpecimenCard({compact = true}: SpecimenCardProps) {
  if (compact) {
    return (
      <div
        className="flex aspect-[4/3] w-full flex-col justify-between border border-rule bg-surface p-6 dark:border-night-rule dark:bg-night-surface"
        aria-label="Typographic optical size specimen comparing display and caption scales"
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted tabular-nums dark:text-night-muted">
          <span>Fraunces</span>
          <span>opsz 9–144</span>
        </div>

        <div className="my-auto flex flex-col gap-3">
          <div
            className="font-display text-[clamp(2.5rem,4vw,3.4rem)] leading-[0.95] tracking-[-0.03em] text-ink dark:text-night-ink"
            style={{fontVariationSettings: '"opsz" 144, "SOFT" 20'}}
          >
            Aa Rg
          </div>
          <div className="h-px w-full bg-rule dark:bg-night-rule" />
          <div className="flex items-baseline justify-between gap-4 text-[13px] leading-snug text-ink-secondary dark:text-night-secondary">
            <span
              className="font-display"
              style={{fontVariationSettings: '"opsz" 9, "SOFT" 60'}}
            >
              Measure: 66ch
            </span>
            <span className="font-mono text-[11px] text-ink-muted tabular-nums dark:text-night-muted">
              17px / 1.72
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted tabular-nums dark:text-night-muted">
          <span>66ch line width</span>
          <span>No. 12</span>
        </div>
      </div>
    );
  }

  return <InteractiveOpticalSpecimen />;
}

export function InteractiveOpticalSpecimen() {
  const [size, setSize] = useState(44);
  const [opsz, setOpsz] = useState(72);

  return (
    <div className="my-8 border border-rule bg-surface p-6 dark:border-night-rule dark:bg-night-surface">
      <div className="flex flex-col gap-4 border-b border-rule pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-night-rule">
        <div>
          <p className="text-xs font-medium text-ink dark:text-night-ink">
            Optical sizing preview
          </p>
          <p className="text-xs text-ink-muted dark:text-night-muted">
            Compare display stroke contrast against softer caption proportions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <label className="flex items-center gap-2.5 text-xs text-ink-secondary dark:text-night-secondary">
            <span className="whitespace-nowrap">Size</span>
            <input
              type="range"
              min={18}
              max={64}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-24 accent-accent dark:accent-night-accent"
            />
            <span className="w-9 font-mono text-[11px] tabular-nums text-ink-muted dark:text-night-muted">
              {size}px
            </span>
          </label>

          <label className="flex items-center gap-2.5 text-xs text-ink-secondary dark:text-night-secondary">
            <span className="whitespace-nowrap">opsz</span>
            <input
              type="range"
              min={9}
              max={144}
              value={opsz}
              onChange={(e) => setOpsz(Number(e.target.value))}
              className="w-24 accent-accent dark:accent-night-accent"
            />
            <span className="w-7 font-mono text-[11px] tabular-nums text-ink-muted dark:text-night-muted">
              {opsz}
            </span>
          </label>
        </div>
      </div>

      <div className="flex min-h-[132px] items-center justify-center py-6">
        <p
          className="font-display text-center leading-[1.08] tracking-[-0.02em] text-ink dark:text-night-ink"
          style={{
            fontSize: `${size}px`,
            fontVariationSettings: `"opsz" ${opsz}, "SOFT" 30`,
          }}
        >
          Reading begins before a sentence ends.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3 text-[11px] font-mono text-ink-muted tabular-nums dark:border-night-rule dark:text-night-muted">
        <span>font-family: Fraunces</span>
        <span>font-variation-settings: &quot;opsz&quot; {opsz}</span>
      </div>
    </div>
  );
}
