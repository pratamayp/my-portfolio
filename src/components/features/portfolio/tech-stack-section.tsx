import { motion, useReducedMotion } from 'motion/react';

import { SectionContainer } from '@/components/atoms';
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
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: EASE_GLYPH }}
        className="mx-auto flex max-w-2xl flex-col items-center text-center"
      >
        <h2 className="font-heading text-foreground pb-1 text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.18] font-normal tracking-tight">
          Tech <span className="text-primary italic">Stack.</span>
        </h2>

        <p className="text-muted-foreground max-w-[52ch] font-sans text-[clamp(0.95rem,1.4vw,1.125rem)] leading-[1.65]">
          Tools and frameworks I reach for across web, mobile, and desktop.
        </p>
      </motion.header>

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
