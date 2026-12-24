import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

import { BrandLogo, SectionLink } from '@/components/atoms';
import { ThemeToggle } from '@/components/molecules';
import { useActiveSection } from '@/hooks';
import { cn } from '@/lib';
import type { NavItem } from '@/types';

const EASE_GLYPH: [number, number, number, number] = [0.32, 0.72, 0, 1];

export interface NavbarProps {
  brandName: string;
  navItems: readonly NavItem[];
  isDark: boolean;
  onToggleTheme: () => void;
}

/**
 * Centered top-floating navigation pill with blurred Birch/Peat surface,
 * scroll-spy active indicator, and responsive mobile drawer.
 */
export function Navbar({
  brandName,
  navItems,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [mobileOpen, setMobileOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileMenuId = useId();

  const sectionIds = useMemo(() => navItems.map((item) => item.id), [navItems]);
  const activeSection = useActiveSection(sectionIds, 'hero');

  const activeLabel = useMemo(() => {
    if (activeSection === 'hero') return null;
    return navItems.find((item) => item.id === activeSection)?.label ?? null;
  }, [activeSection, navItems]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [mobileOpen]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-x-0 top-4 z-40 flex flex-col items-center px-4 sm:top-5"
    >
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.45, ease: EASE_GLYPH }
        }
        className="glass-surface border-border/70 bg-card/60 dark:bg-card/50 pointer-events-auto flex w-full max-w-sm items-center justify-between gap-2 rounded-full border px-2 py-1.5 shadow-xs backdrop-blur-md md:w-auto md:max-w-none"
      >
        <SectionLink
          href="#hero"
          aria-label={`${brandName} — Back to top`}
          onClick={() => setMobileOpen(false)}
          className="focus-visible:ring-ring/50 inline-flex shrink-0 items-center gap-2.5 rounded-full px-2 py-1 focus-visible:ring-3 focus-visible:outline-none"
        >
          <BrandLogo className="w-5" />
          {activeLabel && (
            <span className="text-foreground font-sans text-sm font-medium md:hidden">
              {activeLabel}
            </span>
          )}
        </SectionLink>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <SectionLink
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'focus-visible:ring-ring/50 relative rounded-full px-3.5 py-1.5 font-sans text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:ring-3 focus-visible:outline-none',
                  isActive
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    aria-hidden="true"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                    className="bg-primary absolute inset-x-3.5 bottom-0.5 h-0.5 rounded-full"
                  />
                )}
              </SectionLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <span
            aria-hidden="true"
            className="bg-border/70 mx-1 hidden h-4 w-px md:block"
          />

          <ThemeToggle
            isDark={isDark}
            onToggle={onToggleTheme}
            variant="ghost"
            className="text-muted-foreground hover:text-foreground size-8 rounded-full border-0 bg-transparent hover:bg-transparent dark:bg-transparent dark:hover:bg-transparent"
          />

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls={mobileMenuId}
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            onClick={() => setMobileOpen((prev) => !prev)}
            className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 relative inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-transparent transition-colors focus-visible:ring-3 focus-visible:outline-none md:hidden"
          >
            <span
              className={cn(
                'absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]',
                mobileOpen ? 'translate-y-0 rotate-45' : '-translate-y-1.5'
              )}
            />
            <span
              className={cn(
                'absolute h-0.5 w-4 rounded-full bg-current transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]',
                mobileOpen ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'
              )}
            />
            <span
              className={cn(
                'absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]',
                mobileOpen ? 'translate-y-0 -rotate-45' : 'translate-y-1.5'
              )}
            />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id={mobileMenuId}
            aria-label="Mobile navigation"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -8, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -6, scale: 0.98 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.12 }
                : { duration: 0.24, ease: EASE_GLYPH }
            }
            className="glass-surface border-border/75 bg-card/80 dark:bg-card/75 pointer-events-auto mt-2 w-full max-w-sm origin-top rounded-3xl border p-2.5 shadow-md backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 6 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.22,
                            delay: index * 0.04,
                            ease: EASE_GLYPH,
                          }
                    }
                  >
                    <SectionLink
                      href={item.href}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'focus-visible:ring-ring/50 flex items-center justify-between rounded-2xl px-4 py-2.5 font-sans text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:outline-none',
                        isActive
                          ? 'bg-accent text-foreground'
                          : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground'
                      )}
                    >
                      <span>{item.label}</span>
                    </SectionLink>
                  </motion.li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
