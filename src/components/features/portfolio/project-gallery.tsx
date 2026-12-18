import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

import { cn } from '@/lib';

const EASE_GLYPH: [number, number, number, number] = [0.32, 0.72, 0, 1];

export interface ProjectGalleryProps {
  title: string;
  coverImage?: string | null;
  galleryImages?: readonly string[] | null;
  className?: string;
}

/**
 * Displays a project's main cover preview inside a double-bezel frame.
 * When multiple images are available, renders a selectable thumbnail strip
 * below the main view so clicking any thumbnail promotes it to the main view.
 */
export function ProjectGallery({
  title,
  coverImage,
  galleryImages,
  className,
}: ProjectGalleryProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;

  const images = useMemo(() => {
    const candidates = [
      ...(coverImage ? [coverImage] : []),
      ...(galleryImages ?? []),
    ].filter((url) => Boolean(url && url.trim().length > 0));

    return Array.from(new Set(candidates));
  }, [coverImage, galleryImages]);

  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) {
    return null;
  }

  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const activeImage = images[safeIndex];
  const hasMultiple = images.length > 1;

  return (
    <section
      aria-label={`${title} image preview`}
      className={cn('space-y-3', className)}
    >
      <div className="border-border/80 bg-accent/45 dark:bg-accent/25 rounded-3xl border p-1.5 sm:p-2">
        <div className="border-border/60 bg-muted/40 relative w-full overflow-hidden rounded-[1.125rem] border">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={activeImage}
              src={activeImage}
              alt={
                hasMultiple
                  ? `${title} preview ${safeIndex + 1} of ${images.length}`
                  : `${title} preview`
              }
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.2,
                ease: EASE_GLYPH,
              }}
              className="block h-auto w-full"
            />
          </AnimatePresence>

          {hasMultiple && (
            <div
              aria-hidden="true"
              className="bg-background/80 text-foreground/85 border-border/60 pointer-events-none absolute right-3 bottom-3 rounded-full border px-2.5 py-0.5 font-sans text-xs font-medium backdrop-blur-sm"
            >
              {safeIndex + 1} / {images.length}
            </div>
          )}
        </div>
      </div>

      {hasMultiple && (
        <div
          role="group"
          aria-label={`${title} gallery thumbnails`}
          className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5"
        >
          {images.map((imageUrl, index) => {
            const isSelected = index === safeIndex;

            return (
              <button
                key={`${imageUrl}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View ${title} image ${index + 1} of ${images.length}`}
                aria-pressed={isSelected}
                className={cn(
                  'group bg-muted/40 focus-visible:ring-ring relative aspect-video w-full cursor-pointer overflow-hidden rounded-xl border transition-[border-color,box-shadow] duration-200 ease-out focus-visible:ring-2 focus-visible:outline-none motion-reduce:transition-none',
                  isSelected
                    ? 'border-primary/80 ring-primary/25 ring-2'
                    : 'border-border/70 hover:border-border'
                )}
              >
                <img
                  src={imageUrl}
                  alt=""
                  loading="lazy"
                  className={cn(
                    'h-full w-full object-cover transition-[opacity,filter] duration-200 ease-out motion-reduce:transition-none',
                    isSelected
                      ? 'opacity-100 saturate-100'
                      : 'opacity-70 saturate-75 group-hover:opacity-100 group-hover:saturate-100 group-focus-visible:opacity-100 group-focus-visible:saturate-100'
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'bg-background/30 pointer-events-none absolute inset-0 transition-opacity duration-200 ease-out motion-reduce:transition-none',
                    isSelected
                      ? 'opacity-0'
                      : 'opacity-100 group-hover:opacity-0 group-focus-visible:opacity-0'
                  )}
                />
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
