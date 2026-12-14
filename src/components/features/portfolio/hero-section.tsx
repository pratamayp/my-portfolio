import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

import { portfolioService } from '@/services';

import { HeroDynamicDescription } from './hero-dynamic-description';
import { HeroSweepText } from './hero-sweep-text';

const EASE_GLYPH: [number, number, number, number] = [0.32, 0.72, 0, 1];
const HERO_CYCLE_DURATION = 7.2;
const HERO_CYCLE_DELAY = 1.2;

/**
 * Solid bar separator between Introduction and Description.
 * Sequence: Appear -> Show -> Disappear with constant opacity and primary color,
 * synchronized with the introduction name sweep.
 */
function DynamicHeroSeparator({ reducedMotion }: { reducedMotion: boolean }) {
  if (reducedMotion) {
    return (
      <div aria-hidden="true" className="my-5 flex items-center justify-center">
        <span className="bg-primary block h-1.5 w-12 rounded-full" />
      </div>
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ height: 0 }}
      animate={{
        height: [0, 38, 38, 0, 0],
      }}
      transition={{
        duration: HERO_CYCLE_DURATION,
        delay: HERO_CYCLE_DELAY,
        times: [0, 0.18, 0.58, 0.76, 1],
        repeat: Infinity,
        ease: EASE_GLYPH,
      }}
      className="mt-2.5 flex items-center justify-center overflow-hidden"
    >
      <motion.span
        initial={{ scaleX: 0 }}
        animate={{
          scaleX: [0, 1, 1, 0, 0],
        }}
        transition={{
          duration: HERO_CYCLE_DURATION,
          delay: HERO_CYCLE_DELAY,
          times: [0, 0.18, 0.58, 0.76, 1],
          repeat: Infinity,
          ease: EASE_GLYPH,
        }}
        className="bg-primary block h-1.5 w-14 origin-center rounded-full"
      />
    </motion.div>
  );
}

/**
 * Full-viewport centered hero section with separate introduction and description,
 * dynamic center separator shift, and random looping term highlights.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { introduction, description } = portfolioService.getHeroContent();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const scrollY = useTransform(scrollYProgress, [0, 1], ['0px', '-48px']);
  const scrollOpacity = useTransform(
    scrollYProgress,
    [0, 0.75, 1],
    [1, 1, 0.2]
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden px-6 py-20 md:px-12"
    >
      <motion.div
        style={{ y: scrollY, opacity: scrollOpacity }}
        className="relative z-10 w-full max-w-4xl"
      >
        <div className="flex flex-col items-center justify-center">
          <HeroSweepText
            as="h1"
            text={introduction}
            delayOffset={0}
            wordStagger={0.07}
            syncCycleDuration={HERO_CYCLE_DURATION}
            syncCycleDelay={HERO_CYCLE_DELAY}
            emClassName="text-primary italic"
            className="font-heading text-foreground pb-1 text-[clamp(2.15rem,5.4vw,4.75rem)] leading-[1.18] font-normal tracking-tight"
          />

          <DynamicHeroSeparator reducedMotion={prefersReducedMotion} />

          <HeroDynamicDescription
            text={description}
            nowrapPhrase="across web, mobile, and desktop."
            delayOffset={0.55}
            intervalMs={2500}
            className="text-muted-foreground mt-1.5 max-w-[52ch] font-sans text-[clamp(0.95rem,1.8vw,1.45rem)] leading-[1.65] font-normal tracking-[-0.01em]"
          />
        </div>
      </motion.div>
    </section>
  );
}
