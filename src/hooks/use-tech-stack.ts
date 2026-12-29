import { useEffect, useState } from 'react';

import { portfolioService } from '@/services';
import type { TechStackItem } from '@/types';

export interface UseTechStackResult {
  items: readonly TechStackItem[];
  isLoading: boolean;
  error: string | null;
}

let techStackCache: readonly TechStackItem[] | null = null;

/**
 * Loads tech stack items from Supabase with loading, error, and
 * in-memory session caching so back-navigation renders without flicker.
 */
export function useTechStack(): UseTechStackResult {
  const [items, setItems] = useState<readonly TechStackItem[]>(
    () => techStackCache ?? []
  );
  const [isLoading, setIsLoading] = useState(() => techStackCache === null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (techStackCache !== null) return;

    let isCancelled = false;

    portfolioService
      .fetchTechStack()
      .then((data) => {
        techStackCache = data;
        if (!isCancelled) {
          setItems(data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!isCancelled) {
          setError(
            err instanceof Error ? err.message : 'Failed to load tech stack.'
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
