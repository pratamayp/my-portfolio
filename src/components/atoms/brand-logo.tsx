import { useId } from 'react';
import type { SVGProps } from 'react';

import { cn } from '@/lib';

import {
  LOGO_P_ARCH_PATH,
  LOGO_P_BOWL_PATH,
  LOGO_R_INNER_PATH,
  LOGO_VIEWBOX,
} from './logo-paths';

export interface BrandLogoProps extends Omit<SVGProps<SVGSVGElement>, 'fill'> {
  /** Fill color for the outer `P` paths (arch and lower bowl) */
  pFill?: string;
  /** Fill color for the inner `r` path */
  rFill?: string;
  /** Optional override for the `P` lower-right bowl segment */
  bowlFill?: string;
  pStroke?: string;
  rStroke?: string;
  strokeWidth?: number;
  pOpacity?: number;
  rOpacity?: number;
  gradientStops?: {
    from: string;
    to: string;
  };
}

/**
 * Portfolio `Pr` monogram rendered from the three separated vector paths
 * in `/public/logo.svg`: outer `P` (arch + lower bowl) and inner `r`.
 * Defaults to the Timber & Pine (`--primary` + `--secondary`) theme pairing.
 */
export function BrandLogo({
  pFill = 'var(--primary)',
  rFill = 'var(--secondary)',
  bowlFill,
  pStroke,
  rStroke,
  strokeWidth = 0,
  pOpacity = 1,
  rOpacity = 1,
  gradientStops,
  className,
  ...props
}: BrandLogoProps) {
  const uid = useId();
  const gradientId = `brand-logo-grad-${uid}`;
  const resolvedPFill = gradientStops ? `url(#${gradientId})` : pFill;
  const resolvedBowlFill = bowlFill ?? resolvedPFill;

  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('h-auto w-12 shrink-0', className)}
      aria-hidden={props['aria-label'] ? undefined : true}
      {...props}
    >
      {gradientStops && (
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={gradientStops.from} />
            <stop offset="100%" stopColor={gradientStops.to} />
          </linearGradient>
        </defs>
      )}
      <path
        d={LOGO_P_ARCH_PATH}
        fill={resolvedPFill}
        fillOpacity={pOpacity}
        stroke={pStroke}
        strokeWidth={pStroke ? strokeWidth : undefined}
        strokeLinejoin={pStroke ? 'round' : undefined}
      />
      <path
        d={LOGO_R_INNER_PATH}
        fill={rFill}
        fillOpacity={rOpacity}
        stroke={rStroke}
        strokeWidth={rStroke ? strokeWidth : undefined}
        strokeLinejoin={rStroke ? 'round' : undefined}
      />
      <path
        d={LOGO_P_BOWL_PATH}
        fill={resolvedBowlFill}
        fillOpacity={pOpacity}
        stroke={pStroke}
        strokeWidth={pStroke ? strokeWidth : undefined}
        strokeLinejoin={pStroke ? 'round' : undefined}
      />
    </svg>
  );
}
