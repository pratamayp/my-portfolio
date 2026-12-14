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

interface RippleRingConfig {
  id: string;
  radius: number;
  index: number;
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

interface RipplePath extends Omit<RippleRingConfig, 'radius' | 'index'> {
  d: string;
}

interface Point2D {
  x: number;
  y: number;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SPRING_PARALLAX = { stiffness: 42, damping: 18, mass: 0.9 } as const;

const RIPPLE_ORIGIN_X = 720;
const RIPPLE_ORIGIN_Y = -110;
const RIPPLE_SAMPLE_COUNT = 128;

/**
 * Generates a closed, C1-smooth cubic Bézier path for a wavy ripple contour
 * radiating outward and downward from the top-center origin.
 */
function buildWavyRipplePath(radius: number, ringIndex: number): string {
  const waveScale = 0.72 + ringIndex * 0.085;
  const phase = ringIndex * 0.45;
  const points: Point2D[] = [];

  for (let i = 0; i < RIPPLE_SAMPLE_COUNT; i++) {
    const theta = (i / RIPPLE_SAMPLE_COUNT) * Math.PI * 2;
    const radialWave =
      38 * waveScale * Math.sin(5 * theta + phase) +
      26 * waveScale * Math.cos(9 * theta - phase * 1.1) +
      13 * waveScale * Math.sin(14 * theta + phase * 0.65);

    const r = radius + radialWave;
    const rx = r * 1.24;
    const ry = r * 0.92;

    points.push({
      x: Number((RIPPLE_ORIGIN_X + rx * Math.cos(theta)).toFixed(2)),
      y: Number((RIPPLE_ORIGIN_Y + ry * Math.sin(theta)).toFixed(2)),
    });
  }

  const count = points.length;
  const segments: string[] = [`M ${points[0].x} ${points[0].y}`];

  for (let i = 0; i < count; i++) {
    const p0 = points[(i - 1 + count) % count];
    const p1 = points[i];
    const p2 = points[(i + 1) % count];
    const p3 = points[(i + 2) % count];

    const c1x = Number((p1.x + (p2.x - p0.x) / 6).toFixed(2));
    const c1y = Number((p1.y + (p2.y - p0.y) / 6).toFixed(2));
    const c2x = Number((p2.x - (p3.x - p1.x) / 6).toFixed(2));
    const c2y = Number((p2.y - (p3.y - p1.y) / 6).toFixed(2));

    segments.push(`C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`);
  }

  segments.push('Z');
  return segments.join(' ');
}

const TOP_RIPPLE_CONFIGS: readonly RippleRingConfig[] = [
  {
    id: 'top-ripple-1',
    radius: 200,
    index: 0,
    stroke: 'var(--primary)',
    strokeWidth: 1.5,
    opacity: 0.28,
    delay: 0.06,
    duration: 1.4,
  },
  {
    id: 'top-ripple-2',
    radius: 325,
    index: 1,
    stroke: 'var(--tertiary)',
    strokeWidth: 1.3,
    opacity: 0.25,
    delay: 0.14,
    duration: 1.55,
    pulse: {
      stroke: 'var(--tertiary)',
      duration: 8.5,
      delay: 1.0,
      length: 0.16,
    },
  },
  {
    id: 'top-ripple-3',
    radius: 465,
    index: 2,
    stroke: 'var(--primary)',
    strokeWidth: 1.25,
    opacity: 0.22,
    delay: 0.22,
    duration: 1.7,
  },
  {
    id: 'top-ripple-4',
    radius: 620,
    index: 3,
    stroke: 'var(--secondary)',
    strokeWidth: 1.2,
    opacity: 0.21,
    dashArray: '5 9',
    delay: 0.3,
    duration: 1.85,
    pulse: {
      stroke: 'var(--primary)',
      duration: 10.5,
      delay: 2.1,
      length: 0.14,
    },
  },
  {
    id: 'top-ripple-5',
    radius: 790,
    index: 4,
    stroke: 'var(--muted-foreground)',
    strokeWidth: 1.05,
    opacity: 0.17,
    delay: 0.38,
    duration: 2.0,
  },
  {
    id: 'top-ripple-6',
    radius: 975,
    index: 5,
    stroke: 'var(--primary)',
    strokeWidth: 1.15,
    opacity: 0.18,
    delay: 0.46,
    duration: 2.15,
    pulse: {
      stroke: 'var(--tertiary)',
      duration: 12.0,
      delay: 3.2,
      length: 0.12,
    },
  },
  {
    id: 'top-ripple-7',
    radius: 1175,
    index: 6,
    stroke: 'var(--tertiary)',
    strokeWidth: 1.1,
    opacity: 0.16,
    dashArray: '4 8',
    delay: 0.54,
    duration: 2.3,
  },
  {
    id: 'top-ripple-8',
    radius: 1390,
    index: 7,
    stroke: 'var(--secondary)',
    strokeWidth: 1.05,
    opacity: 0.14,
    delay: 0.62,
    duration: 2.45,
    pulse: {
      stroke: 'var(--secondary)',
      duration: 13.5,
      delay: 4.0,
      length: 0.11,
    },
  },
];

const TOP_RIPPLES: readonly RipplePath[] = TOP_RIPPLE_CONFIGS.map(
  ({ radius, index, ...rest }) => ({
    ...rest,
    d: buildWavyRipplePath(radius, index),
  })
);

const CENTER_READABILITY_MASK_STYLE: CSSProperties = {
  maskImage:
    'radial-gradient(ellipse 52% 44% at 50% 52%, rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0.08) 24%, rgba(0, 0, 0, 0.34) 54%, rgba(0, 0, 0, 1) 88%)',
  WebkitMaskImage:
    'radial-gradient(ellipse 52% 44% at 50% 52%, rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0.08) 24%, rgba(0, 0, 0, 0.34) 54%, rgba(0, 0, 0, 1) 88%)',
};

function RippleContours({
  ripples,
  reducedMotion,
}: {
  ripples: readonly RipplePath[];
  reducedMotion: boolean;
}) {
  return (
    <motion.g
      style={{ transformOrigin: `${RIPPLE_ORIGIN_X}px ${RIPPLE_ORIGIN_Y}px` }}
      animate={
        reducedMotion
          ? undefined
          : {
              x: [0, 8, -8, 0],
              y: [0, 10, -4, 0],
              scale: [1, 1.015, 0.992, 1],
            }
      }
      transition={
        reducedMotion
          ? undefined
          : {
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut',
            }
      }
    >
      {ripples.map((ripple) =>
        reducedMotion ? (
          <path
            key={ripple.id}
            d={ripple.d}
            fill="none"
            stroke={ripple.stroke}
            strokeWidth={ripple.strokeWidth}
            strokeOpacity={ripple.opacity}
            strokeDasharray={ripple.dashArray}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ) : (
          <g key={ripple.id}>
            <motion.path
              d={ripple.d}
              fill="none"
              stroke={ripple.stroke}
              strokeWidth={ripple.strokeWidth}
              strokeDasharray={ripple.dashArray}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, strokeOpacity: 0 }}
              animate={{ pathLength: 1, strokeOpacity: ripple.opacity }}
              transition={{
                pathLength: {
                  duration: ripple.duration,
                  delay: ripple.delay,
                  ease: EASE_OUT_EXPO,
                },
                strokeOpacity: {
                  duration: 0.85,
                  delay: ripple.delay,
                  ease: 'easeOut',
                },
              }}
            />

            {ripple.pulse && (
              <motion.path
                d={ripple.d}
                fill="none"
                stroke={ripple.pulse.stroke}
                strokeWidth={ripple.strokeWidth + 0.85}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{
                  pathLength: ripple.pulse.length ?? 0.14,
                  pathOffset: 0,
                  strokeOpacity: 0,
                }}
                animate={{
                  pathOffset: [0, 1],
                  strokeOpacity: [0, 0.56, 0.56, 0],
                }}
                transition={{
                  pathOffset: {
                    duration: ripple.pulse.duration,
                    delay: ripple.pulse.delay,
                    repeat: Infinity,
                    ease: 'linear',
                  },
                  strokeOpacity: {
                    duration: ripple.pulse.duration,
                    delay: ripple.pulse.delay,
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
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
  scrollTranslateY: MotionValue<number>;
  scrollScale: MotionValue<number>;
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

  const parallaxX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const parallaxY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const scrollTranslateY = useTransform(scrollY, [0, 1200], [0, -48]);
  const scrollScale = useTransform(scrollY, [0, 1200], [1, 1.035]);

  return {
    parallaxX,
    parallaxY,
    scrollTranslateY,
    scrollScale,
  };
}

/**
 * Full-bleed Motion-driven SVG background featuring a single expansive,
 * wavy ripple radiating from the top edge with traveling pulse highlights
 * and pointer/scroll parallax in the OKLCH Earth, Timber & Botanical palette.
 */
export function PortfolioAmbientBackground({
  className,
}: PortfolioAmbientBackgroundProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { parallaxX, parallaxY, scrollTranslateY, scrollScale } =
    useInteractiveParallax(prefersReducedMotion);

  return (
    <div
      aria-hidden="true"
      style={CENTER_READABILITY_MASK_STYLE}
      className={cn(
        'pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-100 transition-opacity duration-300 select-none dark:opacity-45',
        className
      )}
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: scrollTranslateY, scale: scrollScale }
        }
        className="absolute -inset-8"
      >
        <motion.svg
          viewBox="0 0 1440 1000"
          preserveAspectRatio="xMidYMin slice"
          fill="none"
          style={
            prefersReducedMotion ? undefined : { x: parallaxX, y: parallaxY }
          }
          className="h-full w-full"
        >
          <RippleContours
            ripples={TOP_RIPPLES}
            reducedMotion={prefersReducedMotion}
          />
        </motion.svg>
      </motion.div>
    </div>
  );
}
