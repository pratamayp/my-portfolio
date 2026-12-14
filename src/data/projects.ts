import type { ProjectItem } from '@/types';

/**
 * Sample featured projects spanning web, mobile, and desktop.
 * Replace these entries with your real projects or connect Supabase in `portfolioService`.
 */
export const FEATURED_PROJECTS: readonly ProjectItem[] = [
  {
    id: 'timber-design-system',
    slug: 'timber-design-system',
    title: 'Timber UI & Token Engine',
    summary:
      'Multi-theme OKLCH design system and accessible component library built for consistent editorial web applications with zero-runtime token switching.',
    platform: 'Web',
    year: '2026',
    role: 'Lead Frontend Engineer',
    tags: ['React 19', 'TypeScript', 'Tailwind v4', 'OKLCH'],
    imageUrl: '/images/projects/timber-design-system.jpg',
    featured: true,
  },
  {
    id: 'fieldnotes-mobile',
    slug: 'fieldnotes-mobile',
    title: 'Fieldnotes Offline Journal',
    summary:
      'Local-first mobile workspace with gesture-driven navigation, instant full-text search, and conflict-free background sync.',
    platform: 'Mobile',
    year: '2025',
    role: 'Mobile & UI Engineer',
    tags: ['React Native', 'TypeScript', 'SQLite', 'Reanimated'],
    imageUrl: '/images/projects/fieldnotes-mobile.jpg',
    featured: true,
  },
  {
    id: 'atelier-desktop',
    slug: 'atelier-desktop',
    title: 'Atelier Asset Studio',
    summary:
      'Native-feeling desktop utility for inspecting SVG paths, optimizing typography scales, and exporting production-ready design tokens.',
    platform: 'Desktop',
    year: '2025',
    role: 'Frontend Architect',
    tags: ['Electron', 'React', 'Motion', 'Node.js'],
    imageUrl: '/images/projects/atelier-desktop.jpg',
    featured: true,
  },
  {
    id: 'pulse-telemetry-web',
    slug: 'pulse-telemetry-web',
    title: 'Canopy Release Console',
    summary:
      'Real-time deployment and observability dashboard featuring keyboard-first command workflows, virtualized log streams, and role-based views.',
    platform: 'Web',
    year: '2024',
    role: 'Senior Frontend Engineer',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'TanStack'],
    imageUrl: '/images/projects/canopy-release-console.jpg',
    featured: true,
  },
] as const;
