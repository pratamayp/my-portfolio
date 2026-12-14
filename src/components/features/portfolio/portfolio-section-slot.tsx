import { SectionContainer } from '@/components/atoms';
import type { PortfolioSectionMeta } from '@/types';

export interface PortfolioSectionSlotProps {
  section: PortfolioSectionMeta;
}

/**
 * Structural placeholder for upcoming single-page portfolio sections.
 */
export function PortfolioSectionSlot({ section }: PortfolioSectionSlotProps) {
  return (
    <SectionContainer id={section.id}>
      <div className="border-border/80 bg-card text-card-foreground rounded-2xl border p-8 shadow-xs md:p-10">
        <span className="text-primary font-mono text-xs tracking-widest uppercase">
          {section.eyebrow}
        </span>
        <h2 className="font-heading mt-2 text-2xl font-bold md:text-3xl">
          {section.title}
        </h2>
        <p className="text-muted-foreground mt-3 max-w-2xl text-sm leading-relaxed md:text-base">
          {section.description}
        </p>
      </div>
    </SectionContainer>
  );
}
