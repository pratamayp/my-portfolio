import { type CSSProperties, useEffect } from 'react';
import {
  type MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

import { cn } from '@/lib';

export interface PortfolioAmbientBackgroundProps {
  className?: string;
}

interface ContourPath {
  id: string;
  d: string;
  stroke: string;
  strokeWidth: number;
  opacity: number;
  dashArray?: string;
  delay: number;
  duration: number;
  pulse?: {
    stroke: string;
    duration: number;
    delay: number;
    length?: number;
  };
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SPRING_PARALLAX = { stiffness: 42, damping: 18, mass: 0.9 } as const;

/**
 * Top-left timber growth rings & topographic contour cluster.
 */
const TOP_LEFT_CONTOURS: readonly ContourPath[] = [
  {
    id: 'tl-ring-1',
    d: 'M 42 128 C 34 74, 82 32, 138 40 C 194 48, 224 98, 208 148 C 192 198, 136 226, 88 206 C 54 192, 48 164, 42 128 Z',
    stroke: 'var(--primary)',
    strokeWidth: 1.5,
    opacity: 0.28,
    delay: 0.08,
    duration: 1.35,
  },
  {
    id: 'tl-ring-2',
    d: 'M 14 146 C 2 66, 72 8, 152 16 C 234 24, 276 96, 254 170 C 232 244, 150 282, 78 252 C 32 232, 22 192, 14 146 Z',
    stroke: 'var(--tertiary)',
    strokeWidth: 1.25,
    opacity: 0.26,
    delay: 0.18,
    duration: 1.5,
    pulse: {
      stroke: 'var(--tertiary)',
      duration: 7.5,
      delay: 1.1,
      length: 0.22,
    },
  },
  {
    id: 'tl-ring-3',
    d: 'M -12 168 C -26 62, 62 -16, 174 -8 C 282 0, 336 96, 306 196 C 276 296, 168 342, 72 304 C 12 280, -2 224, -12 168 Z',
    stroke: 'var(--primary)',
    strokeWidth: 1.2,
    opacity: 0.21,
    delay: 0.28,
    duration: 1.65,
    pulse: {
      stroke: 'var(--primary)',
      duration: 9.5,
      delay: 1.8,
      length: 0.18,
    },
  },
  {
    id: 'tl-ring-4',
    d: 'M -34 198 C -48 64, 62 -40, 202 -32 C 340 -24, 404 98, 366 228 C 328 356, 192 414, 68 364 C -8 334, -24 268, -34 198 Z',
    stroke: 'var(--secondary)',
    strokeWidth: 1.2,
    opacity: 0.22,
    dashArray: '5 9',
    delay: 0.38,
    duration: 1.8,
  },
  {
    id: 'tl-ring-5',
    d: 'M -52 240 C -68 74, 68 -64, 236 -54 C 402 -44, 480 104, 434 262 C 388 420, 222 490, 72 428 C -20 390, -40 318, -52 240 Z',
    stroke: 'var(--muted-foreground)',
    strokeWidth: 1,
    opacity: 0.17,
    delay: 0.48,
    duration: 1.95,
  },
  {
    id: 'tl-ring-6',
    d: 'M -64 294 C -82 96, 80 -88, 278 -76 C 474 -64, 566 112, 512 302 C 458 492, 260 572, 84 498 C -24 452, -50 374, -64 294 Z',
    stroke: 'var(--primary)',
    strokeWidth: 1.1,
    opacity: 0.14,
    delay: 0.58,
    duration: 2.1,
    pulse: {
      stroke: 'var(--secondary)',
      duration: 12,
      delay: 2.4,
      length: 0.16,
    },
  },
];

/**
 * Bottom-right pine moss & walnut topographic contour cluster.
 */
const BOTTOM_RIGHT_CONTOURS: readonly ContourPath[] = [
  {
    id: 'br-ring-1',
    d: 'M 412 468 C 404 414, 452 374, 506 382 C 560 390, 588 438, 572 490 C 556 542, 500 568, 452 548 C 422 536, 418 504, 412 468 Z',
    stroke: 'var(--secondary)',
    strokeWidth: 1.5,
    opacity: 0.28,
    delay: 0.12,
    duration: 1.35,
  },
  {
    id: 'br-ring-2',
    d: 'M 374 476 C 362 396, 434 336, 516 346 C 598 356, 638 428, 616 504 C 594 580, 512 618, 440 588 C 394 568, 384 524, 374 476 Z',
    stroke: 'var(--primary)',
    strokeWidth: 1.25,
    opacity: 0.24,
    delay: 0.22,
    duration: 1.5,
    pulse: {
      stroke: 'var(--primary)',
      duration: 8.2,
      delay: 1.4,
      length: 0.22,
    },
  },
  {
    id: 'br-ring-3',
    d: 'M 328 486 C 314 378, 408 298, 522 308 C 636 318, 692 414, 662 518 C 632 622, 522 670, 424 630 C 362 604, 340 546, 328 486 Z',
    stroke: 'var(--tertiary)',
    strokeWidth: 1.2,
    opacity: 0.22,
    dashArray: '4 8',
    delay: 0.32,
    duration: 1.65,
  },
  {
    id: 'br-ring-4',
    d: 'M 274 498 C 258 362, 376 254, 524 264 C 672 274, 742 398, 704 532 C 666 666, 526 726, 402 674 C 324 642, 288 570, 274 498 Z',
    stroke: 'var(--secondary)',
    strokeWidth: 1.15,
    opacity: 0.2,
    delay: 0.42,
    duration: 1.8,
    pulse: {
      stroke: 'var(--tertiary)',
      duration: 10.5,
      delay: 2.1,
      length: 0.18,
    },
  },
  {
    id: 'br-ring-5',
    d: 'M 214 510 C 194 342, 340 206, 524 216 C 708 226, 796 380, 748 548 C 700 716, 526 790, 374 726 C 276 686, 230 598, 214 510 Z',
    stroke: 'var(--muted-foreground)',
    strokeWidth: 1,
    opacity: 0.16,
    delay: 0.52,
    duration: 1.95,
  },
  {
    id: 'br-ring-6',
    d: 'M 148 524 C 124 322, 298 156, 522 166 C 746 176, 854 360, 796 566 C 738 772, 526 858, 344 782 C 224 732, 168 628, 148 524 Z',
    stroke: 'var(--primary)',
    strokeWidth: 1.1,
    opacity: 0.14,
    delay: 0.62,
    duration: 2.1,
    pulse: {
      stroke: 'var(--secondary)',
      duration: 12.5,
      delay: 2.8,
      length: 0.15,
    },
  },
];

const CENTER_MASK_STYLE: CSSProperties = {
  maskImage:
    'radial-gradient(ellipse 46% 38% at 50% 50%, rgba(0, 0, 0, 0.16) 0%, rgba(0, 0, 0, 0.62) 48%, rgba(0, 0, 0, 1) 80%)',
  WebkitMaskImage:
    'radial-gradient(ellipse 46% 38% at 50% 50%, rgba(0, 0, 0, 0.16) 0%, rgba(0, 0, 0, 0.62) 48%, rgba(0, 0, 0, 1) 80%)',
};

function ContourCluster({
  contours,
  origin,
  driftDirection,
  reducedMotion,
}: {
  contours: readonly ContourPath[];
  origin: string;
  driftDirection: 1 | -1;
  reducedMotion: boolean;
}) {
  return (
    <motion.g
      style={{ transformOrigin: origin }}
      animate={
        reducedMotion
          ? undefined
          : {
              x: [0, 8 * driftDirection, -6 * driftDirection, 0],
              y: [0, -6 * driftDirection, 5 * driftDirection, 0],
              rotate: [0, 1.5 * driftDirection, -1.1 * driftDirection, 0],
            }
      }
      transition={
        reducedMotion
          ? undefined
          : {
              duration: 18,
              repeat: Infinity,
              ease: 'easeInOut',
            }
      }
    >
      {contours.map((contour) =>
        reducedMotion ? (
          <path
            key={contour.id}
            d={contour.d}
            fill="none"
            stroke={contour.stroke}
            strokeWidth={contour.strokeWidth}
            strokeOpacity={contour.opacity}
            strokeDasharray={contour.dashArray}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ) : (
          <g key={contour.id}>
            <motion.path
              d={contour.d}
              fill="none"
              stroke={contour.stroke}
              strokeWidth={contour.strokeWidth}
              strokeDasharray={contour.dashArray}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, strokeOpacity: 0 }}
              animate={{ pathLength: 1, strokeOpacity: contour.opacity }}
              transition={{
                pathLength: {
                  duration: contour.duration,
                  delay: contour.delay,
                  ease: EASE_OUT_EXPO,
                },
                strokeOpacity: {
                  duration: 0.85,
                  delay: contour.delay,
                  ease: 'easeOut',
                },
              }}
            />

            {contour.pulse && (
              <motion.path
                d={contour.d}
                fill="none"
                stroke={contour.pulse.stroke}
                strokeWidth={contour.strokeWidth + 0.85}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{
                  pathLength: contour.pulse.length ?? 0.2,
                  pathOffset: 0,
                  strokeOpacity: 0,
                }}
                animate={{
                  pathOffset: [0, 1],
                  strokeOpacity: [0, 0.58, 0.58, 0],
                }}
                transition={{
                  pathOffset: {
                    duration: contour.pulse.duration,
                    delay: contour.pulse.delay,
                    repeat: Infinity,
                    ease: 'linear',
                  },
                  strokeOpacity: {
                    duration: contour.pulse.duration,
                    delay: contour.pulse.delay,
                    times: [0, 0.15, 0.85, 1],
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
              />
            )}
          </g>
        )
      )}
    </motion.g>
  );
}

function useInteractiveParallax(reducedMotion: boolean): {
  tlX: MotionValue<number>;
  tlY: MotionValue<number>;
  brX: MotionValue<number>;
  brY: MotionValue<number>;
  tlScrollRotate: MotionValue<number>;
  brScrollRotate: MotionValue<number>;
} {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, SPRING_PARALLAX);
  const smoothY = useSpring(pointerY, SPRING_PARALLAX);

  const { scrollY } = useScroll();

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handlePointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointerX.set(nx);
      pointerY.set(ny);
    };

    const handlePointerLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    window.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [pointerX, pointerY, reducedMotion]);

  const tlX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const tlY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const brX = useTransform(smoothX, [-1, 1], [20, -20]);
  const brY = useTransform(smoothY, [-1, 1], [15, -15]);

  const tlScrollRotate = useTransform(scrollY, [0, 1200], [0, 12]);
  const brScrollRotate = useTransform(scrollY, [0, 1200], [0, -12]);

  return {
    tlX,
    tlY,
    brX,
    brY,
    tlScrollRotate,
    brScrollRotate,
  };
}

/**
 * Full-bleed Motion-driven SVG background with nested topographic contours,
 * traveling pulse highlights, and pointer/scroll parallax calibrated to the
 * OKLCH Earth, Timber & Botanical Woodcraft palette.
 */
export function PortfolioAmbientBackground({
  className,
}: PortfolioAmbientBackgroundProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { tlX, tlY, brX, brY, tlScrollRotate, brScrollRotate } =
    useInteractiveParallax(prefersReducedMotion);

  return (
    <div
      aria-hidden="true"
      style={CENTER_MASK_STYLE}
      className={cn(
        'pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-100 transition-opacity duration-300 select-none dark:opacity-40',
        className
      )}
    >
      {/* Top-left contour & timber growth ring cluster */}
      <motion.svg
        viewBox="0 0 600 600"
        fill="none"
        style={
          prefersReducedMotion
            ? undefined
            : { x: tlX, y: tlY, rotate: tlScrollRotate }
        }
        className="absolute -top-16 -left-16 aspect-square w-[82vw] max-w-185 min-w-85 sm:-top-20 sm:-left-20 md:-top-24 md:-left-24"
      >
        <ContourCluster
          contours={TOP_LEFT_CONTOURS}
          origin="116px 124px"
          driftDirection={1}
          reducedMotion={prefersReducedMotion}
        />
      </motion.svg>

      {/* Bottom-right pine moss & contour ring cluster */}
      <motion.svg
        viewBox="0 0 600 600"
        fill="none"
        style={
          prefersReducedMotion
            ? undefined
            : { x: brX, y: brY, rotate: brScrollRotate }
        }
        className="absolute -right-16 -bottom-16 aspect-square w-[84vw] max-w-195 min-w-90 sm:-right-20 sm:-bottom-20 md:-right-24 md:-bottom-24"
      >
        <ContourCluster
          contours={BOTTOM_RIGHT_CONTOURS}
          origin="492px 472px"
          driftDirection={-1}
          reducedMotion={prefersReducedMotion}
        />
      </motion.svg>
    </div>
  );
}
