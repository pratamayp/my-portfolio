import { motion, useReducedMotion } from 'motion/react';

import { SectionContainer } from '@/components/atoms';
import { SectionHeader } from '@/components/molecules';
import { portfolioService } from '@/services';

const EASE_GLYPH: [number, number, number, number] = [0.32, 0.72, 0, 1];

/**
 * Fourth portfolio section presenting the core tech stack with icon/logo
 * placeholders ready for custom brand marks.
 */
export function TechStackSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const items = portfolioService.getTechStack();

  return (
    <SectionContainer id="stack" className="relative z-10 py-20 md:py-28">
      <SectionHeader
        title="Tech"
        accent="Stack."
        description="Tools and frameworks I reach for across web, mobile, and desktop."
      />

      <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:mt-16 md:gap-4 lg:grid-cols-4">
        {items.map((item, index) => (
          <motion.li
            key={item.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: prefersReducedMotion ? 0 : Math.min(index * 0.03, 0.24),
              ease: EASE_GLYPH,
            }}
            className="border-border/80 bg-card/95 text-card-foreground hover:border-primary/40 flex items-center gap-3.5 rounded-2xl border p-4 shadow-xs transition-colors duration-200"
          >
            {/* Logo / icon placeholder slot */}
            <div
              aria-hidden="true"
              className="border-border/70 bg-muted/60 text-muted-foreground flex size-10 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-semibold uppercase"
            >
              {item.iconUrl ? (
                <img
                  src={item.iconUrl}
                  alt=""
                  loading="lazy"
                  className="size-5 object-contain"
                />
              ) : (
                <span>{item.name.slice(0, 2)}</span>
              )}
            </div>

            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-foreground truncate font-sans text-sm font-semibold tracking-tight md:text-base">
                {item.name}
              </span>
              <span className="text-muted-foreground truncate font-mono text-[11px]">
                {item.role}
              </span>
            </div>
          </motion.li>
        ))}
      </ul>
    </SectionContainer>
  );
}
