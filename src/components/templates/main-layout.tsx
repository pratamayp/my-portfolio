import type { ReactNode } from 'react';

import { BackToTopButton, ThemeToggle } from '@/components/molecules';
import { useTheme } from '@/hooks';

export interface MainLayoutProps {
  children?: ReactNode;
  header?: ReactNode;
  showFloatingThemeToggle?: boolean;
}

/**
 * Minimal portfolio layout shell with optional header slot, floating theme toggle,
 * and back-to-top control.
 */
export function MainLayout({
  children,
  header,
  showFloatingThemeToggle = true,
}: MainLayoutProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="bg-background text-foreground relative min-h-screen overflow-x-clip font-sans transition-colors duration-300">
      {header}

      {showFloatingThemeToggle && (
        <div className="fixed top-6 right-6 z-40 flex items-center gap-2">
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
        </div>
      )}

      <main className="min-h-screen">{children}</main>
      <BackToTopButton />
    </div>
  );
}
