import type { RefObject } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface HorizonArcConfig {
  id: string;
  d: string;
  stroke: string;
  strokeWidth: number;
  opacity: number;
  dashArray?: string;
  pulse?: {
    stroke: string;
    duration: number;
    delay: number;
    length: number;
  };
}

const HORIZON_ARCS: readonly HorizonArcConfig[] = [
  {
    id: 'footer-arc-1',
    d: 'M -80 420 C 260 210, 620 170, 960 260 C 1180 318, 1340 280, 1520 190',
    stroke: 'var(--primary)',
    strokeWidth: 1.5,
    opacity: 0.24,
    pulse: {
      stroke: 'var(--primary)',
      duration: 9,
      delay: 0.4,
      length: 0.16,
    },
  },
  {
    id: 'footer-arc-2',
    d: 'M -60 440 C 310 265, 690 230, 1040 310 C 1240 356, 1380 325, 1520 250',
    stroke: 'var(--tertiary)',
    strokeWidth: 1.25,
    opacity: 0.2,
    dashArray: '6 8',
  },
  {
    id: 'footer-arc-3',
    d: 'M -40 460 C 340 315, 750 290, 1120 355 C 1290 385, 1410 365, 1520 315',
    stroke: 'var(--secondary)',
    strokeWidth: 1.35,
    opacity: 0.22,
    pulse: {
      stroke: 'var(--secondary)',
      duration: 11,
      delay: 1.8,
      length: 0.14,
    },
  },
  {
    id: 'footer-arc-4',
    d: 'M 120 460 C 440 360, 820 345, 1180 395 C 1330 416, 1430 404, 1520 370',
    stroke: 'var(--primary)',
    strokeWidth: 1.1,
    opacity: 0.16,
  },
];

export interface FooterAmbientBackgroundProps {
  footerRef: RefObject<HTMLElement | null>;
  reducedMotion: boolean;
}

/**
 * Self-contained Motion-driven SVG background for the footer featuring
 * bottom-origin horizon arcs with traveling pulse highlights and scroll depth.
 */
export function FooterAmbientBackground({
  footerRef,
  reducedMotion,
}: FooterAmbientBackgroundProps) {
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const parallaxScale = useTransform(scrollYProgress, [0, 1], [0.98, 1]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle warm radial glow anchored at bottom-right */}
      <div
        className="absolute inset-0 opacity-60 dark:opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 75% at 78% 105%, color-mix(in oklch, var(--primary) 16%, transparent) 0%, color-mix(in oklch, var(--tertiary) 8%, transparent) 42%, transparent 78%)',
        }}
      />

      <motion.div
        style={
          reducedMotion ? undefined : { y: parallaxY, scale: parallaxScale }
        }
        className="absolute inset-0"
      >
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="xMidYMax slice"
          fill="none"
          className="h-full w-full opacity-95 dark:opacity-65"
        >
          {HORIZON_ARCS.map((arc) => (
            <g key={arc.id}>
              <path
                d={arc.d}
                stroke={arc.stroke}
                strokeWidth={arc.strokeWidth}
                strokeOpacity={arc.opacity}
                strokeDasharray={arc.dashArray}
                strokeLinecap="round"
              />
              {arc.pulse && !reducedMotion && (
                <motion.path
                  d={arc.d}
                  stroke={arc.pulse.stroke}
                  strokeWidth={arc.strokeWidth + 0.6}
                  strokeOpacity={0.55}
                  strokeLinecap="round"
                  initial={{
                    pathLength: arc.pulse.length,
                    pathOffset: -arc.pulse.length,
                  }}
                  animate={{
                    pathOffset: 1,
                  }}
                  transition={{
                    duration: arc.pulse.duration,
                    delay: arc.pulse.delay,
                    repeat: Infinity,
                    repeatDelay: 2.5,
                    ease: 'linear',
                  }}
                />
              )}
            </g>
          ))}
        </svg>
      </motion.div>

      {/* Soft top fade so the footer blends cleanly from its top hairline */}
      <div className="from-background via-background/35 absolute inset-x-0 top-0 h-24 bg-linear-to-b to-transparent" />
    </div>
  );
}
