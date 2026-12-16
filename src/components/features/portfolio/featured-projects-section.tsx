import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';

import { SectionContainer } from '@/components/atoms';
import { SectionHeader } from '@/components/molecules';
import { Button } from '@/components/ui/button';
import { useProjects } from '@/hooks';
import { ROUTES, cn } from '@/lib';

import { ProjectCard } from './project-card';

const EASE_GLYPH: [number, number, number, number] = [0.32, 0.72, 0, 1];
const SKELETON_COUNT = 4;

/**
 * Asymmetric 12-column bento span pattern (`7+5`, `5+7`) that collapses
 * cleanly to a single column below `md`.
 */
function getBentoSpanClass(index: number, total: number): string {
  if (total === 1) return 'md:col-span-12';
  const pattern = [
    'md:col-span-7',
    'md:col-span-5',
    'md:col-span-5',
    'md:col-span-7',
  ];
  return pattern[index % pattern.length] ?? 'md:col-span-6';
}

/**
 * Second portfolio section showcasing featured projects from Supabase in an
 * asymmetric Timber Bento grid aligned with the Hero's typography and pill-bar rhythm.
 */
export function FeaturedProjectsSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const {
    items: projects,
    isLoading,
    error,
  } = useProjects({
    featuredOnly: true,
  });

  return (
    <SectionContainer
      id="projects"
      className="relative z-10 max-w-6xl py-20 md:py-28"
    >
      <SectionHeader
        title="Featured"
        accent="Projects."
        description="Selected interfaces and systems crafted across web, mobile, and desktop."
      />

      {error ? (
        <div
          role="alert"
          className="border-destructive/30 bg-destructive/5 text-destructive mt-12 rounded-2xl border px-5 py-4 text-sm md:mt-16"
        >
          Unable to load featured projects: {error}
        </div>
      ) : isLoading ? (
        <div
          aria-busy="true"
          aria-label="Loading featured projects"
          className="mt-12 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-12 md:gap-6"
        >
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <div
              key={index}
              className={cn(
                'border-border/60 bg-accent/35 rounded-3xl border p-1.5 sm:p-2',
                getBentoSpanClass(index, SKELETON_COUNT)
              )}
            >
              <div className="border-border/50 bg-card/60 flex min-h-96 animate-pulse flex-col justify-end rounded-[1.125rem] border p-5 md:h-115 md:p-6">
                <div className="bg-muted/70 h-4 w-24 rounded" />
                <div className="bg-muted/70 mt-3 h-6 w-2/3 rounded" />
                <div className="bg-muted/50 mt-2.5 h-4 w-full rounded" />
                <div className="mt-4 flex gap-2">
                  <div className="bg-muted/60 h-5 w-16 rounded-full" />
                  <div className="bg-muted/60 h-5 w-20 rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-12 md:gap-6">
          {projects.map((project, index) => {
            const spanClass = getBentoSpanClass(index, projects.length);
            return (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isNarrow={spanClass === 'md:col-span-5'}
                className={spanClass}
              />
            );
          })}
        </div>
      )}

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.45, delay: 0.08, ease: EASE_GLYPH }}
        className="mt-12 flex justify-center"
      >
        <Button
          variant="outline"
          size="lg"
          nativeButton={false}
          className="group/projects gap-2 px-5"
          render={<Link to={ROUTES.PROJECTS} />}
        >
          <span>View all projects</span>
          <ArrowRight
            className="transition-transform duration-150 ease-out group-hover/projects:translate-x-0.5"
            aria-hidden="true"
          />
        </Button>
      </motion.div>
    </SectionContainer>
  );
}
