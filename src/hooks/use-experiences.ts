import { useEffect, useState } from 'react';

import { portfolioService } from '@/services';
import type { ExperienceItem } from '@/types';

export interface UseExperiencesResult {
  items: readonly ExperienceItem[];
  isLoading: boolean;
  error: string | null;
}

/**
 * Loads work experience milestones from Supabase with loading and error states.
 */
export function useExperiences(): UseExperiencesResult {
  const [items, setItems] = useState<readonly ExperienceItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    portfolioService
      .getExperiences()
      .then((data) => {
        if (!isCancelled) {
          setItems(data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!isCancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to load work experiences.'
          );
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  return { items, isLoading, error };
}
