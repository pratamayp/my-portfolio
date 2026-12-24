import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';

import { BrandLogo, SectionLink } from '@/components/atoms';
import { ROUTES } from '@/lib';

import { FooterAmbientBackground } from './footer-ambient-background';

const QUICK_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Tech Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
] as const;

export interface FooterProps {
  ownerName: string;
  tagline?: string;
}

/**
 * Simple portfolio footer with a dedicated animated horizon-arc background,
 * modest brand summary, and Quick Links navigation.
 */
export function Footer({ ownerName, tagline }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const currentYear = new Date().getFullYear();

  return (
    <footer ref={footerRef} className="relative z-10 overflow-hidden">
      <FooterAmbientBackground
        footerRef={footerRef}
        reducedMotion={prefersReducedMotion}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-28 md:px-10 md:pt-36">
        <div className="grid gap-6 sm:grid-cols-[1.5fr_1fr] sm:items-start sm:gap-10">
          <div>
            <div className="flex items-center gap-3">
              <BrandLogo className="w-6" />
              <p className="font-heading text-foreground text-xl font-bold tracking-tight">
                {ownerName}
              </p>
            </div>
            {tagline && (
              <p className="text-muted-foreground mt-2.5 max-w-sm text-sm leading-relaxed">
                {tagline}
              </p>
            )}
          </div>

          <div>
            <h3 className="font-heading text-foreground mb-3 text-sm font-semibold tracking-tight">
              Quick Links
            </h3>
            <nav
              aria-label="Footer quick links"
              className="text-muted-foreground grid grid-cols-2 gap-x-8 gap-y-2 text-sm"
            >
              {QUICK_LINKS.map((item) => (
                <SectionLink
                  key={item.href}
                  href={item.href}
                  className="hover:text-primary w-fit transition-colors"
                >
                  {item.label}
                </SectionLink>
              ))}
              <Link
                to={ROUTES.LAB}
                className="hover:text-primary w-fit transition-colors"
              >
                Lab
              </Link>
            </nav>
          </div>
        </div>

        <div className="border-border/60 text-muted-foreground mt-6 border-t py-6 text-center text-sm sm:mt-12">
          <p>
            &copy; {currentYear} {ownerName}. Built with craft.
          </p>
        </div>
      </div>
    </footer>
  );
}
