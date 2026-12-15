import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FlaskConical } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

import { ROUTES } from '@/lib';

import { FooterAmbientBackground } from './footer-ambient-background';

const EASE_GLYPH: [number, number, number, number] = [0.32, 0.72, 0, 1];

export interface FooterProps {
  ownerName: string;
  tagline?: string;
}

function splitOwnerName(name: string): { lead: string; accent: string } {
  const parts = name.trim().split(/\s+/);
  if (parts.length <= 1) {
    return { lead: '', accent: `${name.trim()}.` };
  }
  const last = parts.pop() ?? '';
  return { lead: parts.join(' '), accent: `${last}.` };
}

/**
 * Grand editorial closing footer with oversized display signature,
 * dedicated bottom-origin animated background, and Lab link.
 */
export function Footer({ ownerName, tagline }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const currentYear = new Date().getFullYear();
  const { lead, accent } = splitOwnerName(ownerName);

  return (
    <footer
      ref={footerRef}
      className="border-border/80 bg-background relative z-10 overflow-hidden border-t"
    >
      <FooterAmbientBackground
        footerRef={footerRef}
        reducedMotion={prefersReducedMotion}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-16 pb-10 md:px-10 md:pt-24 md:pb-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE_GLYPH }}
          className="flex flex-col items-start gap-4"
        >
          <p className="font-heading text-foreground text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1.08] font-normal tracking-tight">
            {lead ? `${lead} ` : null}
            <span className="text-primary italic">{accent}</span>
          </p>

          {tagline && (
            <p className="text-muted-foreground max-w-xl font-sans text-sm leading-relaxed md:text-base">
              {tagline}
            </p>
          )}
        </motion.div>

        <div className="border-border/60 text-muted-foreground mt-14 flex flex-col items-start justify-between gap-4 border-t pt-6 text-sm sm:flex-row sm:items-center md:mt-20">
          <p>
            &copy; {currentYear} {ownerName}. Built with craft.
          </p>

          <Link
            to={ROUTES.LAB}
            className="group border-border/80 bg-card/85 text-card-foreground hover:border-primary/45 hover:text-primary focus-visible:ring-ring/50 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs shadow-xs backdrop-blur-xs transition-all duration-150 ease-out focus-visible:ring-3 focus-visible:outline-none active:translate-y-px active:scale-[0.97]"
          >
            <FlaskConical className="size-3.5" aria-hidden="true" />
            <span>Lab</span>
            <ArrowUpRight
              className="text-muted-foreground group-hover:text-primary size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}
