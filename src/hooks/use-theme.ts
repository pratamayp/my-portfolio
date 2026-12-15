import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

export type ThemeMode = 'light' | 'dark';

export interface UseThemeResult {
  theme: ThemeMode;
  isDark: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

const THEME_TRANSITION_DURATION_MS = 300;

/**
 * Manages the active color scheme by toggling the `.dark` class on `<html>`.
 * Uses the View Transitions API when available so all background layers,
 * gradients, and surfaces crossfade as a single unified frame.
 */
export function useTheme(initialTheme: ThemeMode = 'light'): UseThemeResult {
  const [theme, setThemeState] = useState<ThemeMode>(initialTheme);
  const themeRef = useRef<ThemeMode>(initialTheme);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
    };
  }, []);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    if (nextTheme === themeRef.current) return;

    const root = document.documentElement;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      typeof document !== 'undefined' &&
      typeof document.startViewTransition === 'function' &&
      !prefersReducedMotion
    ) {
      root.classList.add('theme-transitioning');

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          themeRef.current = nextTheme;
          setThemeState(nextTheme);
        });
        root.classList.toggle('dark', nextTheme === 'dark');
      });

      transition.finished.finally(() => {
        root.classList.remove('theme-transitioning');
      });
      return;
    }

    if (!prefersReducedMotion) {
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
      root.classList.add('theme-transition-fallback');
      fallbackTimerRef.current = window.setTimeout(() => {
        root.classList.remove('theme-transition-fallback');
        fallbackTimerRef.current = null;
      }, THEME_TRANSITION_DURATION_MS + 20);
    }

    themeRef.current = nextTheme;
    setThemeState(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(themeRef.current === 'dark' ? 'light' : 'dark');
  }, [setTheme]);

  return {
    theme,
    isDark: theme === 'dark',
    setTheme,
    toggleTheme,
  };
}
