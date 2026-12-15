import {
  AnimatedThemeToggle,
  type AnimatedThemeToggleProps,
} from '@/components/ui/animated-theme-toggle';

export interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  variant?: AnimatedThemeToggleProps['variant'];
  className?: string;
}

export function ThemeToggle({
  isDark,
  onToggle,
  variant,
  className,
}: ThemeToggleProps) {
  return (
    <AnimatedThemeToggle
      isDark={isDark}
      onToggle={onToggle}
      variant={variant}
      className={className}
    />
  );
}
