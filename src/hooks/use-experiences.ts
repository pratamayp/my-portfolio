import { useEffect, useState } from 'react';

import { portfolioService } from '@/services';
import type { ExperienceItem } from '@/types';

export interface UseExperiencesResult {
  items: readonly ExperienceItem[];
  isLoading: boolean;
  error: string | null;
}

let experiencesCache: readonly ExperienceItem[] | null = null;

/**
 * Loads work experience milestones from Supabase with loading, error, and
 * in-memory session caching so back-navigation renders without flicker.
 */
export function useExperiences(): UseExperiencesResult {
  const [items, setItems] = useState<readonly ExperienceItem[]>(
    () => experiencesCache ?? []
  );
  const [isLoading, setIsLoading] = useState(() => experiencesCache === null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (experiencesCache !== null) return;

    let isCancelled = false;

    portfolioService
      .getExperiences()
      .then((data) => {
        experiencesCache = data;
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
