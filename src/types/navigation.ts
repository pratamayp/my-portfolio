export type SectionId =
  'hero' | 'about' | 'experience' | 'projects' | 'stack' | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export interface PortfolioSectionMeta {
  id: SectionId;
  eyebrow: string;
  title: string;
  description: string;
}

export interface LabExperimentMeta {
  id: string;
  title: string;
  description: string;
  path: string;
  tags: readonly string[];
}
