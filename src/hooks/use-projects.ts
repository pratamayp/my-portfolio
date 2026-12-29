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

const projectsCache = new Map<boolean, readonly ProjectItem[]>();
const projectBySlugCache = new Map<string, ProjectItem | null>();

/**
 * Loads portfolio projects from Supabase with optional featured filtering
 * and in-memory session caching so back-navigation renders without flicker.
 */
export function useProjects(options?: UseProjectsOptions): UseProjectsResult {
  const featuredOnly = options?.featuredOnly ?? false;
  const cachedItems = projectsCache.get(featuredOnly);
  const [state, setState] = useState<{
    featuredOnly: boolean;
    items: readonly ProjectItem[];
    error: string | null;
  } | null>(() =>
    cachedItems !== undefined
      ? { featuredOnly, items: cachedItems, error: null }
      : null
  );

  useEffect(() => {
    if (projectsCache.has(featuredOnly)) return;

    let isCancelled = false;

    portfolioService
      .getProjects({ featuredOnly })
      .then((data) => {
        projectsCache.set(featuredOnly, data);
        if (!isCancelled) {
          setState({ featuredOnly, items: data, error: null });
        }
      })
      .catch((err: unknown) => {
        if (!isCancelled) {
          setState({
            featuredOnly,
            items: [],
            error:
              err instanceof Error ? err.message : 'Failed to load projects.',
          });
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [featuredOnly]);

  if (cachedItems !== undefined) {
    return { items: cachedItems, isLoading: false, error: null };
  }

  const isResolved = state?.featuredOnly === featuredOnly;
  return {
    items: isResolved ? state.items : [],
    isLoading: !isResolved,
    error: isResolved ? state.error : null,
  };
}

/**
 * Loads a single portfolio project by slug from Supabase.
 */
export function useProject(slug?: string): UseProjectResult {
  const cachedProject = slug ? projectBySlugCache.get(slug) : undefined;
  const [state, setState] = useState<{
    slug: string;
    project: ProjectItem | null;
    error: string | null;
  } | null>(() =>
    slug && cachedProject !== undefined
      ? { slug, project: cachedProject, error: null }
      : null
  );

  useEffect(() => {
    if (!slug || projectBySlugCache.has(slug)) return;

    let isCancelled = false;

    portfolioService
      .getProjectBySlug(slug)
      .then((data) => {
        projectBySlugCache.set(slug, data);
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

  if (cachedProject !== undefined) {
    return { project: cachedProject, isLoading: false, error: null };
  }

  const isResolved = state?.slug === slug;
  return {
    project: isResolved ? state.project : null,
    isLoading: !isResolved,
    error: isResolved ? state.error : null,
  };
}
