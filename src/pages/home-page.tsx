import {
  FeaturedProjectsSection,
  HeroSection,
  PortfolioAmbientBackground,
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
    </MainLayout>
  );
}
