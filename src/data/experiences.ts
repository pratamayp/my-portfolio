import type { ExperienceItem } from '@/types';

/**
 * Sample reverse-chronological work experience entries.
 * Replace these entries with your real career history or connect Supabase in `portfolioService`.
 */
export const WORK_EXPERIENCES: readonly ExperienceItem[] = [
  {
    id: 'senior-frontend-studio-north',
    role: 'Senior Frontend Engineer',
    company: 'Studio North Interactive',
    location: 'Remote',
    employmentType: 'Full-time',
    period: '2024 — Present',
    isCurrent: true,
    summary:
      'Leading frontend architecture and design-system engineering for multi-platform web and desktop product suites.',
    highlights: [],
    tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'Motion'],
  },
  {
    id: 'frontend-engineer-canopy-labs',
    role: 'Frontend Engineer',
    company: 'Canopy Digital Labs',
    location: 'Jakarta, ID',
    employmentType: 'Full-time',
    period: '2022 — 2024',
    summary:
      'Built responsive customer dashboards, interactive data workflows, and accessible UI primitives across web and mobile.',
    highlights: [],
    tags: ['React', 'Next.js', 'React Native', 'TypeScript'],
  },
  {
    id: 'ui-engineer-atelier-craft',
    role: 'UI & Frontend Developer',
    company: 'Atelier Craftworks',
    location: 'Remote',
    employmentType: 'Contract',
    period: '2021 — 2022',
    summary:
      'Partnered with product designers to translate editorial prototypes into fast, motion-rich marketing sites and web apps.',
    highlights: [],
    tags: ['TypeScript', 'React', 'CSS', 'Vite'],
  },
  {
    id: 'junior-frontend-banyan-tech',
    role: 'Junior Frontend Developer',
    company: 'Banyan Tech',
    location: 'Jakarta, ID',
    employmentType: 'Full-time',
    period: '2019 — 2021',
    summary:
      'Developed reusable UI components, maintained client web portals, and improved page load performance across core flows.',
    highlights: [],
    tags: ['JavaScript', 'React', 'SCSS', 'REST APIs'],
  },
] as const;
