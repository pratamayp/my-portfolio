import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib';

export interface LabLayoutProps {
  children: ReactNode;
  backToLab?: boolean;
}

/**
 * Minimal floating navigation shell for `/lab/*` reference experiments.
 */
export function LabLayout({ children, backToLab = true }: LabLayoutProps) {
  const target = backToLab ? ROUTES.LAB : ROUTES.HOME;
  const label = backToLab ? 'All Demos' : 'Portfolio';

  return (
    <div className="relative min-h-screen w-full">
      <div className="fixed top-6 left-6 z-20 flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          nativeButton={false}
          className="text-muted-foreground hover:text-foreground gap-1.5"
          render={<Link to={target} state={{ restoreScroll: true }} />}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>{label}</span>
        </Button>
      </div>

      {children}
    </div>
  );
}
