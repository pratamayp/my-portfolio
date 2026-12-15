import { useEffect, useState } from 'react';

import { portfolioService } from '@/services';
import type { ProjectItem } from '@/types';

export interface UseProjectsOptions {
  featuredOnly?: boolean;
}

export interface UseProjectsResult {
  items: readonly ProjectItem[];
  isLoading: boolean;
  error: string | null;
}

export interface UseProjectResult {
  project: ProjectItem | null;
  isLoading: boolean;
  error: string | null;
}

/**
 * Loads portfolio projects from Supabase with optional featured filtering.
 */
export function useProjects(options?: UseProjectsOptions): UseProjectsResult {
  const featuredOnly = options?.featuredOnly ?? false;
  const [items, setItems] = useState<readonly ProjectItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    portfolioService
      .getProjects({ featuredOnly })
      .then((data) => {
        if (!isCancelled) {
          setItems(data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!isCancelled) {
          setError(
            err instanceof Error ? err.message : 'Failed to load projects.'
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
  }, [featuredOnly]);

  return { items, isLoading, error };
}

/**
 * Loads a single portfolio project by slug from Supabase.
 */
export function useProject(slug?: string): UseProjectResult {
  const [state, setState] = useState<{
    slug: string;
    project: ProjectItem | null;
    error: string | null;
  } | null>(null);

  useEffect(() => {
    if (!slug) return;

    let isCancelled = false;

    portfolioService
      .getProjectBySlug(slug)
      .then((data) => {
        if (!isCancelled) {
          setState({ slug, project: data, error: null });
        }
      })
      .catch((err: unknown) => {
        if (!isCancelled) {
          setState({
            slug,
            project: null,
            error:
              err instanceof Error ? err.message : 'Failed to load project.',
          });
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [slug]);

  if (!slug) {
    return { project: null, isLoading: false, error: null };
  }

  const isResolved = state?.slug === slug;
  return {
    project: isResolved ? state.project : null,
    isLoading: !isResolved,
    error: isResolved ? state.error : null,
  };
}
