import type { HeroContent, SiteProfile } from '@/types';

export const SITE_PROFILE: SiteProfile = {
  name: 'Yoga Pratama',
  role: 'Frontend Engineer',
  tagline:
    'Frontend Engineer crafting clean code and seamless interfaces across web, mobile, and desktop.',
  email: 'yogapr.dev@gmail.com',
  githubUrl: 'https://github.com/pratamayp/',
  resumeUrl: '#',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/pratamayp/',
      handle: '@pratamayp',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/pratamayp/',
    },
  ],
};

export const HERO_CONTENT: HeroContent = {
  introduction: "Hi, I'm *Yoga Pratama.*",
  description:
    'A Frontend Engineer crafting clean code and seamless interfaces across web, mobile, and desktop.',
};
