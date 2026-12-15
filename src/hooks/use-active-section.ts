import { useEffect, useState } from 'react';

import type { SectionId } from '@/types';

/**
 * Tracks which portfolio section is currently centered/active in the viewport
 * using `IntersectionObserver` without scroll-event layout reflows.
 */
export function useActiveSection(
  sectionIds: readonly SectionId[],
  defaultSection: SectionId = 'hero'
): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>(defaultSection);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const targets = [defaultSection, ...sectionIds]
      .filter((id, index, arr) => arr.indexOf(id) === index)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0) return;

    const visibleRatios = new Map<SectionId, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(id);
          }
        }

        if (visibleRatios.size === 0) return;

        let topSection: SectionId | null = null;
        let maxRatio = -1;
        for (const [id, ratio] of visibleRatios.entries()) {
          if (ratio > maxRatio) {
            maxRatio = ratio;
            topSection = id;
          }
        }

        if (topSection) {
          setActiveSection(topSection);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    for (const target of targets) {
      observer.observe(target);
    }

    return () => observer.disconnect();
  }, [sectionIds, defaultSection]);

  return activeSection;
}
