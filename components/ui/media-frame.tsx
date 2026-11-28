"use client";

import { Image as ImageIcon } from "lucide-react";

interface MediaFrameProps {
  src?: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  placeholderLabel: string;
  placeholderHint?: string;
}

/**
 * Renders an image when `src` is provided, or a clean monochrome editorial
 * frame when the image path has not been filled in yet.
 */
export default function MediaFrame({
  src,
  alt,
  aspectClassName = "aspect-[4/3]",
  className = "",
  placeholderLabel,
  placeholderHint,
}: MediaFrameProps) {
  const hasImage = Boolean(src && src.trim().length > 0);

  return (
    <div
      className={`relative overflow-hidden border border-border bg-surface ${aspectClassName} ${className}`}
    >
      {hasImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
          <div className="mb-3 flex h-10 w-10 items-center justify-center border border-border bg-background text-muted-foreground">
            <ImageIcon className="h-4 w-4" />
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground">
            {placeholderLabel}
          </p>
          {placeholderHint ? (
            <p className="mt-1.5 max-w-[220px] text-xs leading-relaxed text-muted-foreground">
              {placeholderHint}
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}
