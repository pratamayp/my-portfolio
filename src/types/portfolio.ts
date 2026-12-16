export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export interface SiteProfile {
  name: string;
  role: string;
  tagline: string;
  email: string;
  location?: string;
  githubUrl: string;
  resumeUrl: string;
  socials: readonly SocialLink[];
}

export interface HeroContent {
  introduction: string;
  description: string;
}

export type ProjectPlatform = 'Web' | 'Mobile' | 'Desktop' | 'Cross-Platform';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  platform?: ProjectPlatform;
  year?: string;
  role?: string;
  tags: readonly string[];
  imageUrl?: string;
  galleryImages?: readonly string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export type EmploymentType =
  'Full-time' | 'Contract' | 'Part-time' | 'Freelance' | 'Internship';

export interface ExperienceItem {
  id: string;
  slug?: string;
  role: string;
  company: string;
  companyUrl?: string;
  location?: string;
  employmentType?: EmploymentType;
  period: string;
  isCurrent?: boolean;
  summary: string;
  highlights: readonly string[];
  tags?: readonly string[];
}

export type TechPlatform = 'Web' | 'Mobile' | 'Desktop' | 'Tooling';

export type TechCategory =
  'Core' | 'Styling & Motion' | 'State & Data' | 'Build & Design';

export interface TechStackItem {
  id: string;
  slug?: string;
  name: string;
  role: string;
  iconUrl?: string;
  platforms: readonly TechPlatform[];
  category: TechCategory;
  featured?: boolean;
}
