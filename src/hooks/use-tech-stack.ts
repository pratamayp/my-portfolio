import { useEffect, useState } from 'react';

import { portfolioService } from '@/services';
import type { TechStackItem } from '@/types';

export interface UseTechStackResult {
  items: readonly TechStackItem[];
  isLoading: boolean;
  error: string | null;
}

/**
 * Loads tech stack items from Supabase with loading and error states.
 */
export function useTechStack(): UseTechStackResult {
  const [items, setItems] = useState<readonly TechStackItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    portfolioService
      .fetchTechStack()
      .then((data) => {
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
