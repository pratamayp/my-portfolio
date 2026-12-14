import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'light' | 'dark';

export interface UseThemeResult {
  theme: ThemeMode;
  isDark: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

/**
 * Manages the active color scheme by toggling the `.dark` class on `<html>`.
 */
export function useTheme(initialTheme: ThemeMode = 'light'): UseThemeResult {
  const [theme, setTheme] = useState<ThemeMode>(initialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return {
    theme,
    isDark: theme === 'dark',
    setTheme,
    toggleTheme,
  };
}
