import { Link } from 'react-router-dom';
import { FlaskConical } from 'lucide-react';

import { ThemeToggle } from '@/components/molecules';
import { ROUTES } from '@/lib';
import type { NavItem } from '@/types';

export interface NavbarProps {
  brandName: string;
  navItems: readonly NavItem[];
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({
  brandName,
  navItems,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  return (
    <header className="border-border/80 bg-background/85 sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 md:px-10">
        <a
          href="#hero"
          className="font-heading text-foreground hover:text-primary text-lg font-bold tracking-tight transition-colors"
        >
          {brandName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to={ROUTES.LAB}
            className="border-border bg-muted/60 text-muted-foreground hover:border-primary/40 hover:text-foreground inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 font-mono text-xs transition-colors"
          >
            <FlaskConical className="size-3.5" aria-hidden="true" />
            <span>Lab</span>
          </Link>
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
