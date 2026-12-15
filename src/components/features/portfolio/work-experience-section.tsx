import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

import { SectionContainer } from '@/components/atoms';
import { SectionHeader } from '@/components/molecules';
import { portfolioService } from '@/services';

import { ExperienceTimelineItem } from './experience-timeline-item';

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
      <SectionHeader
        title="Work"
        accent="Experience."
        description="Teams, roles, and systems shaped across web, mobile, and desktop."
      />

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
