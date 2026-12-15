import { ROUTES } from '@/lib';
import type { LabExperimentMeta, NavItem, PortfolioSectionMeta } from '@/types';

export const PORTFOLIO_NAV_ITEMS: readonly NavItem[] = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'stack', label: 'Stack', href: '#stack' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const PORTFOLIO_SECTIONS: readonly PortfolioSectionMeta[] = [
  {
    id: 'hero',
    eyebrow: 'Introduction',
    title: 'Hero Section',
    description:
      'Primary introduction, positioning statement, and primary call-to-action.',
  },
  {
    id: 'about',
    eyebrow: 'Background',
    title: 'About & Craft',
    description:
      'Engineering philosophy, core stack, and architectural principles.',
  },
  {
    id: 'experience',
    eyebrow: 'Timeline',
    title: 'Work Experience',
    description: 'Career milestones, roles, and key technical contributions.',
  },
  {
    id: 'projects',
    eyebrow: 'Selected Work',
    title: 'Featured Projects',
    description:
      'Case studies and production systems (ready for Supabase data integration).',
  },
  {
    id: 'stack',
    eyebrow: 'Capabilities',
    title: 'Tech Stack',
    description:
      'Tools, frameworks, and design systems used across web, mobile, and desktop.',
  },
  {
    id: 'contact',
    eyebrow: 'Get in Touch',
    title: 'Contact',
    description: 'Direct links and future contact workflow.',
  },
] as const;

export const LAB_EXPERIMENTS: readonly LabExperimentMeta[] = [
  {
    id: 'italic-sweep',
    title: 'Italic Sweep Scroll Text',
    description:
      'Scroll-driven typography reveal where words rise into place, sweep letter-by-letter into italic, and open inline ink marks.',
    path: ROUTES.LAB_ITALIC_SWEEP,
    tags: ['Motion', 'Typography', 'Scroll'],
  },
  {
    id: 'inversion-circle',
    title: 'Inversion Circle Scroll',
    description:
      'Pinned scroll track with an expanding circular clip-path that inverts foreground and background contrast.',
    path: ROUTES.LAB_INVERSION_CIRCLE,
    tags: ['Clip-Path', 'Scroll', 'Contrast'],
  },
  {
    id: 'animated-wave-footer',
    title: 'Animated Wave Footer',
    description:
      'Layered SVG wave footer with continuous horizontal wave motion, newsletter form, quick links, and social actions.',
    path: ROUTES.LAB_ANIMATED_WAVE_FOOTER,
    tags: ['SVG', 'Animation', 'Footer'],
  },
  {
    id: 'logo-variations',
    title: 'Logo Theme Variations',
    description:
      'Color, outline, monochrome, gradient, and lockup explorations of the portfolio monogram in the Earth & Timber palette.',
    path: ROUTES.LAB_LOGO_VARIATIONS,
    tags: ['Brand', 'SVG', 'Theme'],
  },
] as const;
