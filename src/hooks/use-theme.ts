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
const THEME_STORAGE_KEY = 'theme';
const THEME_CHANGE_EVENT = 'portfolio-theme-change';

function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark';
}

function getInitialTheme(fallback: ThemeMode): ThemeMode {
  if (typeof window !== 'undefined') {
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (isThemeMode(stored)) {
        return stored;
      }
    } catch {
      // Ignore storage access errors (e.g. private browsing restrictions).
    }
  }

  if (
    typeof document !== 'undefined' &&
    document.documentElement.classList.contains('dark')
  ) {
    return 'dark';
  }

  return fallback;
}

function persistTheme(nextTheme: ThemeMode): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch {
    // Ignore storage write errors.
  }

  window.dispatchEvent(
    new CustomEvent<ThemeMode>(THEME_CHANGE_EVENT, { detail: nextTheme })
  );
}

/**
 * Manages the active color scheme by toggling the `.dark` class on `<html>`
 * and persisting the preference in `localStorage`.
 * Uses the View Transitions API when available so all background layers,
 * gradients, and surfaces crossfade as a single unified frame.
 */
export function useTheme(initialTheme: ThemeMode = 'light'): UseThemeResult {
  const [theme, setThemeState] = useState<ThemeMode>(() =>
    getInitialTheme(initialTheme)
  );
  const themeRef = useRef<ThemeMode>(theme);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const handleThemeChange = (event: Event) => {
      const nextTheme = (event as CustomEvent<ThemeMode>).detail;
      if (isThemeMode(nextTheme) && nextTheme !== themeRef.current) {
        themeRef.current = nextTheme;
        setThemeState(nextTheme);
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (
        event.key === THEME_STORAGE_KEY &&
        isThemeMode(event.newValue) &&
        event.newValue !== themeRef.current
      ) {
        themeRef.current = event.newValue;
        setThemeState(event.newValue);
      }
    };

    window.addEventListener(THEME_CHANGE_EVENT, handleThemeChange);
    window.addEventListener('storage', handleStorage);

    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, handleThemeChange);
      window.removeEventListener('storage', handleStorage);
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
    };
  }, []);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    if (nextTheme === themeRef.current) return;

    persistTheme(nextTheme);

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
