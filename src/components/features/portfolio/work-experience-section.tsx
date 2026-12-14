import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

import { SectionContainer } from '@/components/atoms';
import { portfolioService } from '@/services';

import { ExperienceTimelineItem } from './experience-timeline-item';

const EASE_GLYPH: [number, number, number, number] = [0.32, 0.72, 0, 1];

/**
 * Third portfolio section presenting career milestones along a scroll-drawn
 * Walnut Timber vertical timeline.
 */
export function WorkExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const experiences = portfolioService.getExperienceList();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 62%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <SectionContainer id="experience" className="relative z-10 py-20 md:py-28">
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: EASE_GLYPH }}
        className="mx-auto flex max-w-2xl flex-col items-center text-center"
      >
        <h2 className="font-heading text-foreground pb-1 text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.18] font-normal tracking-tight">
          Work <span className="text-primary italic">Experience.</span>
        </h2>

        <p className="text-muted-foreground max-w-[52ch] font-sans text-[clamp(0.95rem,1.4vw,1.125rem)] leading-[1.65]">
          Teams, roles, and systems shaped across web, mobile, and desktop.
        </p>
      </motion.header>

      <div ref={timelineRef} className="relative mt-12 md:mt-16">
        {/* Base vertical rail */}
        <div
          aria-hidden="true"
          className="bg-border/80 absolute top-2.5 bottom-2.5 left-[11px] w-px -translate-x-1/2 md:left-[calc(14rem+1.25rem)]"
        />

        {/* Scroll-drawn Walnut Timber progress line */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { scaleY: lineScaleY }}
          className="bg-primary absolute top-2.5 bottom-2.5 left-[11px] w-0.5 origin-top -translate-x-1/2 rounded-full md:left-[calc(14rem+1.25rem)]"
        />

        <ol className="flex flex-col gap-8 md:gap-10">
          {experiences.map((experience, index) => (
            <ExperienceTimelineItem
              key={experience.id}
              experience={experience}
              index={index}
            />
          ))}
        </ol>
      </div>
    </SectionContainer>
  );
}
