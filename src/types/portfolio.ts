export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export interface SiteProfile {
  name: string;
  role: string;
  tagline: string;
  githubUrl: string;
  resumeUrl: string;
  socials: readonly SocialLink[];
}

export interface HeroContent {
  introduction: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  tags: readonly string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: readonly string[];
}
