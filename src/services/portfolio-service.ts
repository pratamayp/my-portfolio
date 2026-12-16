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
  ProjectPlatform,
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
  getProjects: (options?: {
    featuredOnly?: boolean;
  }) => Promise<readonly ProjectItem[]>;
  getProjectBySlug: (slug: string) => Promise<ProjectItem | null>;
  getExperiences: () => Promise<readonly ExperienceItem[]>;
}

const PROJECT_SELECT_COLUMNS =
  'id, slug, title, summary, platform, year, role, tags, image_url, gallery_images, repo_url, live_url, featured';

function mapProjectRow(row: {
  id: string;
  slug: string;
  title: string;
  summary: string;
  platform: string | null;
  year: string | null;
  role: string | null;
  tags: string[];
  image_url: string | null;
  gallery_images: string[];
  repo_url: string | null;
  live_url: string | null;
  featured: boolean;
}): ProjectItem {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    platform: (row.platform as ProjectPlatform) ?? undefined,
    year: row.year ?? undefined,
    role: row.role ?? undefined,
    tags: row.tags,
    imageUrl: row.image_url ?? undefined,
    galleryImages: row.gallery_images,
    repoUrl: row.repo_url ?? undefined,
    liveUrl: row.live_url ?? undefined,
    featured: row.featured,
  };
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
  getProjects: async (options) => {
    let query = supabase
      .from('projects')
      .select(PROJECT_SELECT_COLUMNS)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (options?.featuredOnly) {
      query = query.eq('featured', true);
    }

    const { data, error } = await query;

    if (error) {
      throw new Error(error.message);
    }

    return data.map(mapProjectRow);
  },
  getProjectBySlug: async (slug) => {
    const { data, error } = await supabase
      .from('projects')
      .select(PROJECT_SELECT_COLUMNS)
      .eq('slug', slug)
      .maybeSingle();

    if (error) {
      throw new Error(error.message);
    }

    return data ? mapProjectRow(data) : null;
  },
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
