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
import { supabase } from '@/lib';
import type {
  EmploymentType,
  ExperienceItem,
  HeroContent,
  LabExperimentMeta,
  NavItem,
  PortfolioSectionMeta,
  ProjectItem,
  SiteProfile,
  TechCategory,
  TechPlatform,
  TechStackItem,
} from '@/types';

/**
 * Data-access boundary for portfolio content.
 * Static typed config in `@/data` is progressively backed by Supabase queries.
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
  fetchTechStack: () => Promise<readonly TechStackItem[]>;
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
  fetchTechStack: async () => {
    const { data, error } = await supabase
      .from('tech_stack')
      .select('id, slug, name, role, icon_url, platforms, category, featured')
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true });

    if (error) {
      throw new Error(error.message);
    }

    return data.map((row) => ({
      id: row.id,
      slug: row.slug,
      name: row.name,
      role: row.role,
      iconUrl: row.icon_url ?? undefined,
      platforms: row.platforms as TechPlatform[],
      category: row.category as TechCategory,
      featured: row.featured,
    }));
  },
  getProjects: async () => FEATURED_PROJECTS,
  getExperiences: async () => {
    const { data, error } = await supabase
      .from('work_experiences')
      .select(
        'id, slug, role, company, company_url, location, employment_type, period, is_current, summary, highlights, tags'
      )
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return data.map((row) => ({
      id: row.id,
      slug: row.slug,
      role: row.role,
      company: row.company,
      companyUrl: row.company_url ?? undefined,
      location: row.location ?? undefined,
      employmentType: (row.employment_type as EmploymentType) ?? undefined,
      period: row.period,
      isCurrent: row.is_current,
      summary: row.summary,
      highlights: row.highlights,
      tags: row.tags,
    }));
  },
};
