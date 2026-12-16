import { type CSSProperties, useRef } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

import { GitHubIcon, LinkedInIcon } from '@/components/atoms';
import { Button } from '@/components/ui/button';
import { portfolioService } from '@/services';

import { HeroDynamicDescription } from './hero-dynamic-description';
import { HeroSweepText } from './hero-sweep-text';

const EASE_GLYPH: [number, number, number, number] = [0.32, 0.72, 0, 1];
const HERO_CYCLE_DURATION = 7.2;
const HERO_CYCLE_DELAY = 1.2;

const HERO_READABILITY_BACKDROP_STYLE: CSSProperties = {
  backgroundImage:
    'radial-gradient(ellipse 52% 44% at 50% 52%, color-mix(in oklch, var(--background) 95%, transparent) 0%, color-mix(in oklch, var(--background) 92%, transparent) 24%, color-mix(in oklch, var(--background) 66%, transparent) 54%, transparent 88%)',
};

/**
 * Solid bar separator between Introduction and Description.
 * Sequence: Appear -> Show -> Disappear with constant opacity and primary color,
 * synchronized with the introduction name sweep.
 */
function DynamicHeroSeparator({ reducedMotion }: { reducedMotion: boolean }) {
  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="my-3 flex items-center justify-center md:my-5"
      >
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
      className="mt-1 flex items-center justify-center overflow-hidden max-md:max-h-6 md:mt-2.5"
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
  const { resumeUrl, socials } = portfolioService.getSiteProfile();
  const githubHref =
    socials.find((social) => social.label.toLowerCase() === 'github')?.href ??
    '#';
  const linkedinHref =
    socials.find((social) => social.label.toLowerCase() === 'linkedin')?.href ??
    '#';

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
      <div
        aria-hidden="true"
        style={HERO_READABILITY_BACKDROP_STYLE}
        className="pointer-events-none absolute inset-0 z-0 select-none"
      />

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
            className="text-muted-foreground mt-0.5 max-w-[52ch] font-sans text-[clamp(0.95rem,1.8vw,1.45rem)] leading-[1.65] font-normal tracking-[-0.01em] md:mt-1.5"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9, ease: EASE_GLYPH }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <Button
              variant="default"
              size="lg"
              nativeButton={false}
              className="gap-2 px-5"
              render={
                <a
                  href={resumeUrl}
                  {...(resumeUrl !== '#'
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                />
              }
            >
              <span>View Resume</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              nativeButton={false}
              className="gap-2 px-5"
              render={<a href="#contact" />}
            >
              <Mail className="size-4" aria-hidden="true" />
              <span>Contact</span>
            </Button>

            <div className="flex items-center gap-2.5">
              {(
                [
                  {
                    href: githubHref,
                    label: 'GitHub profile',
                    Icon: GitHubIcon,
                  },
                  {
                    href: linkedinHref,
                    label: 'LinkedIn profile',
                    Icon: LinkedInIcon,
                  },
                ] as const
              ).map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(href !== '#'
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="text-muted-foreground hover:text-primary focus-visible:ring-ring/50 inline-flex items-center justify-center rounded-md p-1 transition-all duration-150 ease-out hover:scale-105 focus-visible:ring-3 focus-visible:outline-none active:translate-y-px active:scale-95"
                >
                  <Icon className="size-8" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
