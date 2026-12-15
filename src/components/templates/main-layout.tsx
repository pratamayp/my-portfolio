import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { FlaskConical } from 'lucide-react';

import { BackToTopButton, ThemeToggle } from '@/components/molecules';
import { useTheme } from '@/hooks';
import { ROUTES } from '@/lib';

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
        <Link
          to={ROUTES.LAB}
          className="bg-card/85 text-card-foreground hover:border-primary dark:hover:border-primary inline-flex items-center gap-1.5 rounded-lg border border-transparent px-3 py-2 font-mono text-xs shadow-xs backdrop-blur-sm transition-all duration-150 ease-out hover:bg-[color-mix(in_oklch,var(--card),black_7%)] active:translate-y-px active:scale-[0.96] dark:hover:bg-[color-mix(in_oklch,var(--card),black_24%)]"
        >
          <FlaskConical className="size-3.5" aria-hidden="true" />
          <span>Lab</span>
        </Link>
        <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
      </div>

      <main className="min-h-screen">{children}</main>
      <BackToTopButton />
    </div>
  );
}
