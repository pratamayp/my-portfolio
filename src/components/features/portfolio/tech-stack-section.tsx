import { motion, useReducedMotion } from 'motion/react';

import { SectionContainer } from '@/components/atoms';
import { SectionHeader } from '@/components/molecules';
import { useTechStack } from '@/hooks';

const EASE_GLYPH: [number, number, number, number] = [0.32, 0.72, 0, 1];
const SKELETON_COUNT = 8;

/**
 * Fourth portfolio section presenting the core tech stack fetched from Supabase.
 */
export function TechStackSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { items, isLoading, error } = useTechStack();

  return (
    <SectionContainer id="stack" className="relative z-10 py-20 md:py-28">
      <SectionHeader
        title="Tech"
        accent="Stack."
        description="Tools and frameworks I reach for across web, mobile, and desktop."
      />

      {error ? (
        <div
          role="alert"
          className="border-destructive/30 bg-destructive/5 text-destructive mt-12 rounded-2xl border px-5 py-4 text-sm md:mt-16"
        >
          Unable to load tech stack: {error}
        </div>
      ) : isLoading ? (
        <ul
          aria-busy="true"
          aria-label="Loading tech stack"
          className="mt-12 flex flex-wrap justify-center gap-3 md:mt-16 md:gap-4"
        >
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <li
              key={index}
              className="border-border/60 bg-card/60 flex w-[calc((100%-0.75rem)/2)] animate-pulse items-center gap-3.5 rounded-2xl border p-4 sm:w-[calc((100%-1.5rem)/3)] md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]"
            >
              <div className="bg-muted/70 size-10 shrink-0 rounded-xl" />
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <div className="bg-muted/70 h-4 w-24 rounded" />
                <div className="bg-muted/50 h-3 w-16 rounded" />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-12 flex flex-wrap justify-center gap-3 md:mt-16 md:gap-4">
          {items.map((item, index) => (
            <motion.li
              key={item.id}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 28, scale: 0.94 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : {
                      scale: 1.05,
                      transition: { duration: 0.2, ease: EASE_GLYPH },
                    }
              }
              viewport={{
                once: true,
                amount: 0.25,
                margin: '0px 0px -60px 0px',
              }}
              transition={{
                duration: 0.55,
                delay: prefersReducedMotion ? 0 : Math.min(index * 0.045, 0.32),
                ease: EASE_GLYPH,
              }}
              className="border-border/80 bg-card/95 text-card-foreground hover:border-primary/40 flex w-[calc((100%-0.75rem)/2)] items-center gap-2 rounded-2xl border p-4 shadow-xs transition-colors duration-200 sm:w-[calc((100%-1.5rem)/3)] md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]"
            >
              {/* Logo / icon slot */}
              {item.iconUrl ? (
                <img
                  src={item.iconUrl}
                  alt=""
                  loading="lazy"
                  aria-hidden="true"
                  className="size-9 shrink-0 object-contain"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="border-border/70 bg-muted/60 text-muted-foreground flex size-9 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-semibold uppercase"
                >
                  <span>{item.name.slice(0, 2)}</span>
                </div>
              )}

              <div className="flex min-w-0 flex-col">
                <span className="text-foreground truncate font-sans text-sm font-semibold tracking-tight md:text-base">
                  {item.name}
                </span>
                <span className="text-muted-foreground truncate font-sans text-[11px]">
                  {item.role}
                </span>
              </div>
            </motion.li>
          ))}
        </ul>
      )}
    </SectionContainer>
  );
}
