import { AnimatedThemeToggle } from '@/components/ui/animated-theme-toggle';

export interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  className?: string;
}

export function ThemeToggle({ isDark, onToggle, className }: ThemeToggleProps) {
  return (
    <AnimatedThemeToggle
      isDark={isDark}
      onToggle={onToggle}
      className={className}
    />
  );
}
