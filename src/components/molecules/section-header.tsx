import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';

import { cn } from '@/lib';

const EASE_GLYPH: [number, number, number, number] = [0.32, 0.72, 0, 1];

const SECTION_HEADER_BACKDROP_STYLE: CSSProperties = {
  backgroundImage:
    'radial-gradient(ellipse 58% 54% at 50% 50%, color-mix(in oklch, var(--background) 95%, transparent) 0%, color-mix(in oklch, var(--background) 92%, transparent) 28%, color-mix(in oklch, var(--background) 66%, transparent) 58%, transparent 90%)',
};

export interface SectionHeaderProps {
  title: string;
  accent: string;
  description: string;
  className?: string;
}

/**
 * Centered section header with a soft radial readability scrim that dims
 * the ambient background behind the title and subtitle without hard edges.
 */
export function SectionHeader({
  title,
  accent,
  description,
  className,
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: EASE_GLYPH }}
      className={cn(
        'relative mx-auto flex max-w-2xl flex-col items-center text-center',
        className
      )}
    >
      <div
        aria-hidden="true"
        style={SECTION_HEADER_BACKDROP_STYLE}
        className="pointer-events-none absolute -inset-x-12 -inset-y-8 z-0 select-none sm:-inset-x-20 sm:-inset-y-10"
      />

      <h2 className="font-heading text-foreground relative z-10 pb-1 text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.18] font-normal tracking-tight">
        {title} <span className="text-primary italic">{accent}</span>
      </h2>

      <p className="text-muted-foreground relative z-10 max-w-[52ch] font-sans text-[clamp(0.95rem,1.4vw,1.125rem)] leading-[1.65]">
        {description}
      </p>
    </motion.header>
  );
}
