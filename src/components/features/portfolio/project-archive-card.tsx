import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';

import { GitHubIcon } from '@/components/atoms';
import { Button } from '@/components/ui/button';
import { ROUTES, cn } from '@/lib';
import type { ProjectItem } from '@/types';

import { ProjectImagePlaceholder } from './project-image-placeholder';

const EASE_GLYPH: [number, number, number, number] = [0.32, 0.72, 0, 1];

export interface ProjectArchiveCardProps {
  project: ProjectItem;
  index?: number;
  className?: string;
}

/**
 * Full-width horizontal double-bezel project card for the `/projects` archive.
 * Mirrors `ProjectCard`'s Timber Bento framing with always-visible details on the right.
 */
export function ProjectArchiveCard({
  project,
  index = 0,
  className,
}: ProjectArchiveCardProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl !== '#');
  const hasRepoUrl = Boolean(project.repoUrl && project.repoUrl !== '#');
  const metaParts = [project.platform, project.year].filter(Boolean);
  const detailPath = `${ROUTES.PROJECTS}/${project.slug}`;

  return (
    <motion.article
      initial={
        prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.45,
        delay: prefersReducedMotion ? 0 : (index % 3) * 0.07,
        ease: EASE_GLYPH,
      }}
      className={cn(
        'group border-border/80 bg-accent/45 hover:border-primary/40 dark:bg-accent/25 rounded-3xl border p-1.5 transition-colors duration-300 sm:p-2',
        className
      )}
    >
      <div className="border-border/60 bg-card text-card-foreground grid grid-cols-1 overflow-hidden rounded-[1.125rem] border shadow-[inset_0_1px_0_oklch(1_0_0/0.55)] md:min-h-64 md:grid-cols-12 dark:shadow-[inset_0_1px_0_oklch(1_0_0/0.06)]">
        {/* Left: Cover image */}
        <Link
          to={detailPath}
          state={{ from: 'projects' }}
          aria-label={`Open ${project.title} details`}
          className="bg-muted/40 relative aspect-16/10 w-full overflow-hidden md:col-span-5 md:aspect-auto md:h-full"
        >
          {project.imageUrl ? (
            <img
              src={project.imageUrl}
              alt={`${project.title} cover`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 md:absolute md:inset-0"
            />
          ) : (
            <div className="h-full w-full md:absolute md:inset-0">
              <ProjectImagePlaceholder />
            </div>
          )}

          {metaParts.length > 0 && (
            <div className="pointer-events-none absolute top-4 left-4">
              <div className="border-border/60 bg-card/85 text-card-foreground inline-flex items-center rounded-full border px-3 py-1 font-sans text-xs font-medium tracking-wide shadow-xs backdrop-blur-xs">
                <span>{metaParts.join(' · ')}</span>
              </div>
            </div>
          )}
        </Link>

        {/* Right: Always-visible project details */}
        <div className="border-border/50 flex flex-col justify-between gap-5 border-t p-5 md:col-span-7 md:border-t-0 md:border-l md:p-7">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-heading text-xl leading-snug font-bold tracking-tight md:text-2xl">
                <Link
                  to={detailPath}
                  state={{ from: 'projects' }}
                  className="hover:text-primary focus-visible:ring-ring/50 rounded-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  {project.title}
                </Link>
              </h2>
              {project.role && (
                <span className="text-muted-foreground shrink-0 font-mono text-xs">
                  {project.role}
                </span>
              )}
            </div>

            <p className="text-muted-foreground font-sans text-sm leading-relaxed md:text-[15px]">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <ul
              aria-label={`${project.title} technologies`}
              className="flex flex-wrap gap-1.5 sm:min-w-0 sm:flex-1"
            >
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="bg-secondary text-secondary-foreground rounded-full px-2.5 py-0.5 font-sans text-[11px] font-medium"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="flex shrink-0 items-center gap-3">
              {hasRepoUrl && (
                <Button
                  variant="ghost"
                  size="sm"
                  nativeButton={false}
                  render={
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} source code on GitHub`}
                    />
                  }
                >
                  <GitHubIcon data-icon="inline-start" aria-hidden="true" />
                  <span>Code</span>
                </Button>
              )}
              {hasLiveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.title} live site`}
                  className="group/link text-foreground hover:text-foreground/80 focus-visible:ring-ring/50 inline-flex shrink-0 items-center gap-1 rounded-sm font-sans text-sm font-semibold whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  <span className="underline-offset-4 group-hover/link:underline">
                    Visit
                  </span>
                  <ArrowUpRight
                    className="size-3.5 transition-transform duration-150 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}
              <Link
                to={detailPath}
                state={{ from: 'projects' }}
                aria-label={`View details for ${project.title}`}
                className="group/detail text-primary hover:text-primary/85 focus-visible:ring-ring/50 inline-flex items-center gap-1 rounded-sm font-sans text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                <span className="underline-offset-4 group-hover/detail:underline">
                  View details
                </span>
                <ArrowRight
                  className="size-3.5 transition-transform duration-150 ease-out group-hover/detail:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
