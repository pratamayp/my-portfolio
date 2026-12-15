import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

import { cn } from '@/lib';
import type { ExperienceItem } from '@/types';

const EASE_GLYPH: [number, number, number, number] = [0.32, 0.72, 0, 1];

export interface ExperienceTimelineItemProps {
  experience: ExperienceItem;
  index: number;
  className?: string;
}

/**
 * Single milestone row in the Work Experience timeline.
 * Aligns period & company metadata on the left rail (desktop) with a concise
 * editorial role summary and tech stack on the right.
 */
export function ExperienceTimelineItem({
  experience,
  index,
  className,
}: ExperienceTimelineItemProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const subMeta = [experience.location, experience.employmentType]
    .filter(Boolean)
    .join(' · ');

  const baseDelay = prefersReducedMotion ? 0 : Math.min(index * 0.1, 0.3);

  return (
    <li
      className={cn(
        'group relative pl-8 md:grid md:grid-cols-[17rem_2rem_minmax(0,1fr)] md:items-start md:pl-0',
        className
      )}
    >
      {/* Left metadata rail */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25, margin: '0px 0px -60px 0px' }}
        transition={{
          duration: 0.6,
          delay: baseDelay,
          ease: EASE_GLYPH,
        }}
        className="mb-3 flex flex-col gap-1 md:mb-0 md:pt-1 md:text-right"
      >
        <div className="flex flex-wrap items-center gap-2 md:justify-end">
          <span className="text-primary font-mono text-xs font-medium">
            {experience.period}
          </span>
          {experience.isCurrent && (
            <span className="border-tertiary/30 bg-tertiary/15 text-tertiary rounded-full border px-2 py-0.5 font-sans text-[11px] font-semibold tracking-wide dark:text-amber-300">
              Current
            </span>
          )}
        </div>

        <div className="font-heading text-foreground text-base font-bold md:whitespace-nowrap">
          {experience.companyUrl ? (
            <a
              href={experience.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary inline-flex items-center gap-1 transition-colors"
            >
              <span>{experience.company}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span>{experience.company}</span>
          )}
        </div>

        {subMeta && (
          <p className="text-muted-foreground font-sans text-xs">{subMeta}</p>
        )}
      </motion.div>

      {/* Center timeline node */}
      <div
        aria-hidden="true"
        className="absolute top-2 left-2.75 -translate-x-1/2 md:static md:flex md:translate-x-0 md:justify-center md:pt-2"
      >
        <span
          className={cn(
            'block size-3.5 rounded-full transition-colors duration-300',
            experience.isCurrent
              ? 'bg-primary ring-primary/20 ring-4'
              : 'border-primary/60 bg-background group-hover:border-primary border-2'
          )}
        />
      </div>

      {/* Right editorial role card */}
      <motion.div
        initial={
          prefersReducedMotion ? false : { opacity: 0, y: 36, scale: 0.96 }
        }
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25, margin: '0px 0px -60px 0px' }}
        transition={{
          duration: 0.7,
          delay: prefersReducedMotion ? 0 : baseDelay + 0.08,
          ease: EASE_GLYPH,
        }}
        className="border-border/80 bg-card/90 text-card-foreground group-hover:border-primary/40 rounded-2xl border p-5 shadow-xs transition-colors duration-300 md:p-6"
      >
        <h3 className="font-heading text-foreground text-lg leading-snug font-bold tracking-tight md:text-xl">
          {experience.role}
        </h3>

        <p className="text-muted-foreground mt-2 font-sans text-sm leading-relaxed md:text-base">
          {experience.summary}
        </p>

        {experience.highlights.length > 0 && (
          <ul className="mt-3 flex flex-col gap-1.5">
            {experience.highlights.map((highlight) => (
              <li
                key={highlight}
                className="text-muted-foreground flex items-start gap-2.5 font-sans text-sm leading-relaxed"
              >
                <span
                  aria-hidden="true"
                  className="bg-primary/70 mt-2 size-1.5 shrink-0 rounded-full"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        {experience.tags && experience.tags.length > 0 && (
          <ul
            aria-label={`${experience.role} technologies`}
            className="mt-4 flex flex-wrap gap-1.5"
          >
            {experience.tags.map((tag) => (
              <li
                key={tag}
                className="bg-secondary/15 text-secondary border-secondary/25 rounded-full border px-2.5 py-0.5 font-mono text-[11px] dark:text-emerald-400"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </motion.div>
    </li>
  );
}
