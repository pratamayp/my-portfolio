import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

import { SectionContainer } from '@/components/atoms';
import { SectionHeader } from '@/components/molecules';
import { useExperiences } from '@/hooks';

import { ExperienceTimelineItem } from './experience-timeline-item';

const SKELETON_COUNT = 3;

/**
 * Third portfolio section presenting career milestones fetched from Supabase
 * along a scroll-drawn Walnut Timber vertical timeline.
 */
export function WorkExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { items: experiences, isLoading, error } = useExperiences();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 62%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <SectionContainer
      id="experience"
      className="relative z-10 max-w-6xl py-20 md:py-28"
    >
      <SectionHeader
        title="Work"
        accent="Experience."
        description="Teams, roles, and systems shaped across web, mobile, and desktop."
      />

      {error ? (
        <div
          role="alert"
          className="border-destructive/30 bg-destructive/5 text-destructive mt-12 rounded-2xl border px-5 py-4 text-sm md:mt-16"
        >
          Unable to load work experience: {error}
        </div>
      ) : (
        <div ref={timelineRef} className="relative mt-12 md:mt-16">
          {/* Base vertical rail */}
          <div
            aria-hidden="true"
            className="bg-border/80 absolute top-2.5 bottom-2.5 left-2.75 w-px -translate-x-1/2 md:left-72"
          />

          {/* Scroll-drawn Walnut Timber progress line */}
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { scaleY: lineScaleY }}
            className="bg-primary absolute top-2.5 bottom-2.5 left-2.75 w-0.5 origin-top -translate-x-1/2 rounded-full md:left-72"
          />

          {isLoading ? (
            <ol
              aria-busy="true"
              aria-label="Loading work experience"
              className="flex flex-col gap-8 md:gap-10"
            >
              {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <li
                  key={index}
                  className="relative pl-8 md:grid md:grid-cols-[17rem_2rem_minmax(0,1fr)] md:items-start md:pl-0"
                >
                  <div className="mb-3 flex animate-pulse flex-col gap-2 md:mb-0 md:items-end md:pt-1">
                    <div className="bg-muted/70 h-3.5 w-28 rounded" />
                    <div className="bg-muted/70 h-4 w-40 rounded" />
                    <div className="bg-muted/50 h-3 w-24 rounded" />
                  </div>

                  <div
                    aria-hidden="true"
                    className="absolute top-2 left-2.75 -translate-x-1/2 md:static md:flex md:translate-x-0 md:justify-center md:pt-2"
                  >
                    <span className="border-border bg-background block size-3.5 rounded-full border-2" />
                  </div>

                  <div className="border-border/60 bg-card/60 animate-pulse rounded-2xl border p-5 md:p-6">
                    <div className="bg-muted/70 h-5 w-48 rounded" />
                    <div className="bg-muted/50 mt-3 h-4 w-full rounded" />
                    <div className="bg-muted/50 mt-2 h-4 w-4/5 rounded" />
                    <div className="mt-4 flex gap-2">
                      <div className="bg-muted/60 h-5 w-16 rounded-full" />
                      <div className="bg-muted/60 h-5 w-20 rounded-full" />
                      <div className="bg-muted/60 h-5 w-14 rounded-full" />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <ol className="flex flex-col gap-8 md:gap-10">
              {experiences.map((experience, index) => (
                <ExperienceTimelineItem
                  key={experience.id}
                  experience={experience}
                  index={index}
                />
              ))}
            </ol>
          )}
        </div>
      )}
    </SectionContainer>
  );
}
