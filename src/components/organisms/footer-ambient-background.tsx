import type { RefObject } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export interface FooterAmbientBackgroundProps {
  footerRef: RefObject<HTMLElement | null>;
  reducedMotion: boolean;
}

interface WaveLayerProps {
  d: string;
  fillClassName: string;
  duration: number;
  reducedMotion: boolean;
}

function WaveLayer({
  d,
  fillClassName,
  duration,
  reducedMotion,
}: WaveLayerProps) {
  return (
    <motion.div
      animate={reducedMotion ? undefined : { x: ['0%', '-50%'] }}
      transition={
        reducedMotion
          ? undefined
          : { duration, repeat: Infinity, ease: 'linear' }
      }
      className="absolute inset-y-0 left-0 flex h-full w-[200%] min-w-[3600px]"
    >
      {[0, 1].map((index) => (
        <svg
          key={index}
          className="h-full w-1/2 shrink-0"
          viewBox="0 0 1800 500"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d={d} fill="currentColor" className={fillClassName} />
        </svg>
      ))}
    </motion.div>
  );
}

/**
 * Self-contained animated SVG wave background for the footer with two
 * independently paced wave layers that continuously shift relative to each other.
 */
export function FooterAmbientBackground({
  footerRef,
  reducedMotion,
}: FooterAmbientBackgroundProps) {
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const parallaxScale = useTransform(scrollYProgress, [0, 1], [0.99, 1]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Background gradient transitioning from transparent at top to solid base at bottom */}
      <div className="via-background/70 to-background absolute inset-0 bg-linear-to-b from-transparent via-50%" />
      <div className="to-primary/24 dark:to-primary/6 absolute inset-0 bg-linear-to-b from-transparent via-transparent" />

      <motion.div
        style={
          reducedMotion ? undefined : { y: parallaxY, scale: parallaxScale }
        }
        className="absolute inset-x-0 bottom-0 h-full mask-[linear-gradient(to_bottom,transparent_0%,black_22%,black_100%)] sm:h-[84%] sm:mask-[linear-gradient(to_bottom,transparent_0%,black_32%,black_100%)]"
      >
        <WaveLayer
          d="M0 210C220 50 420 20 620 110C820 200 1000 280 1220 140C1420 25 1620 270 1800 210V500H0V210Z"
          fillClassName="text-primary/26 dark:text-primary/7"
          duration={18}
          reducedMotion={reducedMotion}
        />
        <WaveLayer
          d="M0 175C200 275 420 260 620 130C820 10 1040 90 1240 220C1440 310 1620 100 1800 175V500H0V175Z"
          fillClassName="text-primary/40 dark:text-primary/11"
          duration={11}
          reducedMotion={reducedMotion}
        />
      </motion.div>
    </div>
  );
}
