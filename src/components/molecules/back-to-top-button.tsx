import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';

import { cn } from '@/lib';

const EASE_GLYPH: [number, number, number, number] = [0.32, 0.72, 0, 1];
const SCROLL_THRESHOLD_PX = 360;

export interface BackToTopButtonProps {
  className?: string;
}

/**
 * Floating bottom-right button that appears after scrolling down and
 * smoothly scrolls back to the top of the page.
 */
export function BackToTopButton({ className }: BackToTopButtonProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { scrollY } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const shouldShow = latest > SCROLL_THRESHOLD_PX;
    setIsVisible((prev) => (prev === shouldShow ? prev : shouldShow));
  });

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          key="back-to-top"
          type="button"
          aria-label="Back to top"
          onClick={handleScrollToTop}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 16, scale: 0.9 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 12, scale: 0.92 }
          }
          whileHover={prefersReducedMotion ? undefined : { y: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.15 }
              : { duration: 0.28, ease: EASE_GLYPH }
          }
          className={cn(
            'group border-border/70 bg-card/85 text-card-foreground hover:border-primary focus-visible:ring-ring/50 dark:hover:border-primary fixed right-6 bottom-6 z-40 inline-flex size-11 cursor-pointer items-center justify-center rounded-full border shadow-sm backdrop-blur-sm transition-colors duration-150 ease-out hover:bg-[color-mix(in_oklch,var(--card),black_7%)] focus-visible:ring-3 focus-visible:outline-none dark:hover:bg-[color-mix(in_oklch,var(--card),black_24%)]',
            className
          )}
        >
          <ArrowUp
            className="size-4 transition-transform duration-150 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
