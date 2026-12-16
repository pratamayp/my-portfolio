import { ImageOff } from 'lucide-react';

/**
 * Fallback visual shown in project cards when no cover image URL is provided.
 */
export function ProjectImagePlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="bg-muted/30 text-muted-foreground/70 flex h-full w-full flex-col items-center justify-center gap-2"
    >
      <div className="border-border/60 bg-background/70 flex size-11 items-center justify-center rounded-2xl border shadow-xs">
        <ImageOff className="size-5" />
      </div>
      <span className="font-serif text-[11px] tracking-wider uppercase">
        No preview
      </span>
    </div>
  );
}
