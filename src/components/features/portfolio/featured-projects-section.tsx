import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

import { GitHubIcon, SectionContainer } from '@/components/atoms';
import { Button } from '@/components/ui/button';
import { portfolioService } from '@/services';

import { ProjectCard } from './project-card';

const EASE_GLYPH: [number, number, number, number] = [0.32, 0.72, 0, 1];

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
 * Second portfolio section showcasing featured projects in an asymmetric
 * Timber Bento grid aligned with the Hero's typography and pill-bar rhythm.
 */
export function FeaturedProjectsSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const projects = portfolioService.getFeaturedProjects();
  const { githubUrl } = portfolioService.getSiteProfile();

  return (
    <SectionContainer
      id="projects"
      className="relative z-10 max-w-6xl py-20 md:py-28"
    >
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: EASE_GLYPH }}
        className="mx-auto flex max-w-2xl flex-col items-center text-center"
      >
        <h2 className="font-heading text-foreground pb-1 text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.18] font-normal tracking-tight">
          Featured <span className="text-primary italic">Projects.</span>
        </h2>

        <p className="text-muted-foreground max-w-[52ch] font-sans text-[clamp(0.95rem,1.4vw,1.125rem)] leading-[1.65]">
          Selected interfaces and systems crafted across web, mobile, and
          desktop.
        </p>
      </motion.header>

      <div className="mt-12 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-12 md:gap-6">
        {projects.map((project, index) => {
          const spanClass = getBentoSpanClass(index, projects.length);
          return (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isLead={index === 0}
              isNarrow={spanClass === 'md:col-span-5'}
              className={spanClass}
            />
          );
        })}
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.15, ease: EASE_GLYPH }}
        className="mt-12 flex justify-center"
      >
        <Button
          variant="outline"
          size="lg"
          nativeButton={false}
          className="group/github gap-2 px-5"
          render={
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" />
          }
        >
          <GitHubIcon data-icon="inline-start" aria-hidden="true" />
          <span>Explore more on GitHub</span>
          <ArrowUpRight
            data-icon="inline-end"
            className="transition-transform duration-150 ease-out group-hover/github:translate-x-0.5 group-hover/github:-translate-y-0.5"
            aria-hidden="true"
          />
        </Button>
      </motion.div>
    </SectionContainer>
  );
}
