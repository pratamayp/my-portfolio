import type { ReactNode } from 'react';

import { BackToTopButton, ThemeToggle } from '@/components/molecules';
import { useTheme } from '@/hooks';

export interface MainLayoutProps {
  children?: ReactNode;
}

/**
 * Minimal portfolio layout shell with floating Lab link and theme toggle.
 */
export function MainLayout({ children }: MainLayoutProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="bg-background text-foreground relative min-h-screen font-sans transition-colors duration-300">
      <div className="fixed top-6 right-6 z-40 flex items-center gap-2">
        <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
      </div>

      <main className="min-h-screen">{children}</main>
      <BackToTopButton />
    </div>
  );
}
