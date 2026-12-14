import {
  FEATURED_PROJECTS,
  HERO_CONTENT,
  LAB_EXPERIMENTS,
  PORTFOLIO_NAV_ITEMS,
  PORTFOLIO_SECTIONS,
  SITE_PROFILE,
  TECH_STACK_ITEMS,
  WORK_EXPERIENCES,
} from '@/data';
import type {
  ExperienceItem,
  HeroContent,
  LabExperimentMeta,
  NavItem,
  PortfolioSectionMeta,
  ProjectItem,
  SiteProfile,
  TechStackItem,
} from '@/types';

/**
 * Data-access boundary for portfolio content.
 * Currently backed by static typed config in `@/data`;
 * designed to swap cleanly to Supabase queries in a later phase.
 */
export interface PortfolioRepository {
  getSiteProfile: () => SiteProfile;
  getHeroContent: () => HeroContent;
  getNavItems: () => readonly NavItem[];
  getSectionMetas: () => readonly PortfolioSectionMeta[];
  getLabExperiments: () => readonly LabExperimentMeta[];
  getFeaturedProjects: () => readonly ProjectItem[];
  getExperienceList: () => readonly ExperienceItem[];
  getTechStack: () => readonly TechStackItem[];
  getProjects: () => Promise<readonly ProjectItem[]>;
  getExperiences: () => Promise<readonly ExperienceItem[]>;
}

export const portfolioService: PortfolioRepository = {
  getSiteProfile: () => SITE_PROFILE,
  getHeroContent: () => HERO_CONTENT,
  getNavItems: () => PORTFOLIO_NAV_ITEMS,
  getSectionMetas: () => PORTFOLIO_SECTIONS,
  getLabExperiments: () => LAB_EXPERIMENTS,
  getFeaturedProjects: () =>
    FEATURED_PROJECTS.filter((project) => project.featured !== false),
  getExperienceList: () => WORK_EXPERIENCES,
  getTechStack: () => TECH_STACK_ITEMS,
  getProjects: async () => FEATURED_PROJECTS,
  getExperiences: async () => WORK_EXPERIENCES,
};
