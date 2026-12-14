import {
  FeaturedProjectsSection,
  HeroSection,
  PortfolioAmbientBackground,
  TechStackSection,
  WorkExperienceSection,
} from '@/components/features/portfolio';
import { MainLayout } from '@/components/templates';

export default function HomePage() {
  return (
    <MainLayout>
      <PortfolioAmbientBackground />
      <HeroSection />
      <FeaturedProjectsSection />
      <WorkExperienceSection />
      <TechStackSection />
    </MainLayout>
  );
}
