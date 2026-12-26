'use client';

import Image from 'next/image';
import {ImageOff} from 'lucide-react';
import {useState} from 'react';

export interface OptimizedImageProps {
  src?: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
  containerClassName?: string;
  caption?: string;
  figureLabel?: string;
  objectFit?: 'cover' | 'contain';
}

/**
 * Wraps next/image with locked aspect ratio reservation (zero CLS),
 * AVIF/WebP optimization, eager priority loading strictly for above-the-fold heroes,
 * figure captions, and a composed fallback state if an asset fails to load.
 */
export function OptimizedImage({
  src,
  alt,
  width,
  height,
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1120px',
  className = '',
  containerClassName = '',
  caption,
  figureLabel,
  objectFit = 'cover',
}: OptimizedImageProps) {
  const [errored, setErrored] = useState(!src);
  const ratioStyle = {aspectRatio: `${width} / ${height}`};

  const frame = (
    <div
      style={ratioStyle}
      className={`relative w-full overflow-hidden bg-surface dark:bg-night-surface ${containerClassName}`}
    >
      {errored || !src ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-rule p-6 text-center dark:border-night-rule">
          <ImageOff
            className="h-5 w-5 text-ink-muted dark:text-night-muted"
            aria-hidden="true"
          />
          <p className="max-w-xs text-xs text-ink-muted dark:text-night-muted">
            {alt}
          </p>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          quality={85}
          onError={() => setErrored(true)}
          className={`h-full w-full ${
            objectFit === 'cover' ? 'object-cover' : 'object-contain'
          } ${className}`}
        />
      )}
    </div>
  );

  if (!caption && !figureLabel) {
    return frame;
  }

  return (
    <figure className="m-0">
      {frame}
      <figcaption className="mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[13px] leading-relaxed text-ink-muted dark:text-night-muted">
        {figureLabel && (
          <span className="font-mono text-[11px] text-ink-secondary tabular-nums dark:text-night-secondary">
            {figureLabel}
          </span>
        )}
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
