import type { ReactNode } from 'react';

import { cn } from '@/lib';
import type { SectionId } from '@/types';

export interface SectionContainerProps {
  id: SectionId;
  children: ReactNode;
  className?: string;
}

/**
 * Semantic section wrapper providing consistent width, spacing, and anchor scroll offset.
 */
export function SectionContainer({
  id,
  children,
  className,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={cn(
        'mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-16 md:px-10 md:py-24',
        className
      )}
    >
      {children}
    </section>
  );
}
