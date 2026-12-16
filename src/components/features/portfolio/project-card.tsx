import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';

import { GitHubIcon } from '@/components/atoms';
import { Button } from '@/components/ui/button';
import { ROUTES, cn } from '@/lib';
import type { ProjectItem } from '@/types';

import { ProjectImagePlaceholder } from './project-image-placeholder';

const EASE_GLYPH: [number, number, number, number] = [0.32, 0.72, 0, 1];

export interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  isNarrow?: boolean;
  className?: string;
}

/**
 * Tactile double-bezel project card with a full-bleed cover image at rest.
 * On hover or keyboard focus, the cover smoothly shrinks to ~58% height
 * to reveal the title, description, role, and tech stack below.
 */
export function ProjectCard({
  project,
  index,
  isNarrow = false,
  className,
}: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [isActive, setIsActive] = useState(false);
  const [isTouchOnly, setIsTouchOnly] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(hover: none)');
    const sync = () => setIsTouchOnly(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  const isRevealed = isActive || isTouchOnly || !project.imageUrl;
  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl !== '#');
  const hasRepoUrl = Boolean(project.repoUrl && project.repoUrl !== '#');
  const metaParts = [project.platform, project.year].filter(Boolean);
  const detailPath = `${ROUTES.PROJECTS}/${project.slug}`;

  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.55, ease: EASE_GLYPH };

  return (
    <motion.article
      initial={
        prefersReducedMotion ? false : { opacity: 0, y: 36, scale: 0.96 }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25, margin: '0px 0px -60px 0px' }}
      transition={{
        duration: 0.7,
        delay: prefersReducedMotion ? 0 : (index % 2) * 0.12,
        ease: EASE_GLYPH,
      }}
      tabIndex={0}
      aria-label={`${project.title} project card`}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onFocus={() => setIsActive(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsActive(false);
        }
      }}
      onClick={() => {
        if (isTouchOnly) {
          setIsActive((prev) => !prev);
        }
      }}
      className={cn(
        'group border-border/80 bg-accent/45 hover:border-primary/40 focus-visible:ring-ring/50 dark:bg-accent/25 rounded-3xl border p-1.5 transition-colors duration-300 focus-visible:ring-3 focus-visible:outline-none sm:p-2',
        className
      )}
    >
      <div className="border-border/60 bg-card text-card-foreground relative flex h-107.5 flex-col overflow-hidden rounded-[1.125rem] border shadow-[inset_0_1px_0_oklch(1_0_0/0.55)] md:h-115 dark:shadow-[inset_0_1px_0_oklch(1_0_0/0.06)]">
        {/* Cover image: occupies 100% at rest and shrinks smoothly to ~50% on hover */}
        <motion.div
          initial={false}
          animate={{ height: isRevealed ? '50%' : '100%' }}
          transition={transition}
          className="bg-muted/40 relative w-full shrink-0 overflow-hidden"
        >
          <Link
            to={detailPath}
            state={{ from: 'home' }}
            aria-label={`Open ${project.title} details`}
            className="block h-full w-full focus-visible:outline-none"
          >
            {project.imageUrl ? (
              <motion.img
                src={project.imageUrl}
                alt={`${project.title} cover`}
                loading="lazy"
                initial={false}
                animate={{ scale: isRevealed ? 1.03 : 1 }}
                transition={transition}
                className="h-full w-full object-cover"
              />
            ) : (
              <ProjectImagePlaceholder />
            )}
          </Link>

          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ opacity: isRevealed ? 0 : 1 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.5, ease: 'easeInOut' }
            }
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/85 via-black/40 to-transparent"
          />

          {project.imageUrl && (
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ opacity: isRevealed ? 1 : 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.5, ease: 'easeInOut' }
              }
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/35 via-black/15 to-transparent"
            />
          )}

          <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
            {metaParts.length > 0 && (
              <div className="border-border/60 bg-card/85 text-card-foreground inline-flex items-center rounded-full border px-3 py-1 font-sans text-xs font-medium tracking-wide shadow-xs backdrop-blur-xs">
                <span>{metaParts.join(' · ')}</span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Morphing title & role: travels from the bottom of the cover to the middle details header */}
        <motion.div
          layout="position"
          transition={transition}
          className={cn(
            'pointer-events-none absolute inset-x-5 z-10 flex flex-col md:inset-x-6',
            isRevealed
              ? cn(
                  'top-[calc(50%+1rem+1px)] gap-0.5 md:top-[calc(50%+1.125rem+1px)]',
                  !isNarrow &&
                    'sm:flex-row sm:items-center sm:justify-between sm:gap-3'
                )
              : 'bottom-5 gap-1 md:bottom-6'
          )}
        >
          <h3
            className={cn(
              'font-heading w-fit text-lg leading-snug font-bold tracking-tight transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none md:text-xl',
              isRevealed ? 'text-foreground' : 'text-white drop-shadow-xs'
            )}
          >
            <Link
              to={detailPath}
              state={{ from: 'home' }}
              className="hover:text-primary focus-visible:ring-ring/50 pointer-events-auto inline-block rounded-sm focus-visible:ring-2 focus-visible:outline-none"
            >
              {project.title}
            </Link>
          </h3>
          {project.role && (
            <span
              className={cn(
                'shrink-0 font-mono transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none',
                isRevealed
                  ? 'text-muted-foreground text-[11px]'
                  : 'text-xs text-white/75'
              )}
            >
              {project.role}
            </span>
          )}
        </motion.div>

        {/* Details panel: revealed smoothly in the lower ~42% */}
        <motion.div
          initial={false}
          animate={{
            opacity: isRevealed ? 1 : 0,
            y: isRevealed ? 0 : 14,
          }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  duration: 0.42,
                  delay: isRevealed ? 0.08 : 0,
                  ease: EASE_GLYPH,
                }
          }
          aria-hidden={!isRevealed}
          className="border-border/50 flex min-h-0 flex-1 flex-col justify-between gap-2.5 border-t px-5 py-4 md:px-6 md:py-4.5"
        >
          <div className="flex flex-col gap-1.5">
            <div
              aria-hidden="true"
              className={cn(
                'pointer-events-none invisible flex flex-col gap-0.5 select-none',
                !isNarrow &&
                  'sm:flex-row sm:items-center sm:justify-between sm:gap-3'
              )}
            >
              <h3 className="font-heading text-lg leading-snug font-bold tracking-tight md:text-xl">
                {project.title}
              </h3>
              {project.role && (
                <span className="shrink-0 font-mono text-[11px]">
                  {project.role}
                </span>
              )}
            </div>

            <p
              className={cn(
                'text-muted-foreground font-sans text-sm leading-relaxed',
                isNarrow ? 'line-clamp-2' : 'line-clamp-5'
              )}
            >
              {project.summary}
            </p>
          </div>

          <div
            className={cn(
              'flex flex-wrap items-center justify-between gap-2.5',
              !isNarrow && 'sm:flex-nowrap sm:gap-4'
            )}
          >
            <ul
              aria-label={`${project.title} technologies`}
              className={cn(
                'flex flex-wrap gap-1.5',
                !isNarrow && 'sm:min-w-0 sm:flex-1'
              )}
            >
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="bg-secondary/15 text-secondary border-secondary/25 rounded-full border px-2.5 py-0.5 font-mono text-[11px] dark:text-emerald-400"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div
              className={cn(
                'flex items-center gap-2',
                !isNarrow && 'sm:shrink-0'
              )}
              onClick={(event) => event.stopPropagation()}
            >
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
                <Button
                  variant="ghost"
                  size="sm"
                  nativeButton={false}
                  className="group/link"
                  render={
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  <span>Visit</span>
                  <ArrowUpRight
                    data-icon="inline-end"
                    className="transition-transform duration-150 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Button>
              )}
              <Link
                to={detailPath}
                state={{ from: 'home' }}
                aria-label={`View details for ${project.title}`}
                className="group/detail text-primary hover:text-primary/85 focus-visible:ring-ring/50 inline-flex shrink-0 items-center gap-1 rounded-sm font-sans text-sm font-semibold whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:outline-none"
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
        </motion.div>
      </div>
    </motion.article>
  );
}
