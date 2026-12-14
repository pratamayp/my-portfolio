import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FlaskConical } from 'lucide-react';

import { ROUTES } from '@/lib';

export interface LabLayoutProps {
  children: ReactNode;
  backToLab?: boolean;
}

/**
 * Minimal floating navigation shell for `/lab/*` reference experiments.
 */
export function LabLayout({ children, backToLab = true }: LabLayoutProps) {
  return (
    <div className="relative min-h-screen w-full">
      <div className="fixed top-6 left-6 z-20 flex items-center gap-2">
        <Link
          to={ROUTES.HOME}
          className="border-border bg-card/85 text-card-foreground hover:border-primary/50 inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium shadow-xs backdrop-blur-sm transition"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>Portfolio</span>
        </Link>
        {backToLab && (
          <Link
            to={ROUTES.LAB}
            className="border-border bg-card/85 text-card-foreground hover:border-primary/50 inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium shadow-xs backdrop-blur-sm transition"
          >
            <FlaskConical className="size-4" aria-hidden="true" />
            <span>All Demos</span>
          </Link>
        )}
      </div>

      {children}
    </div>
  );
}
