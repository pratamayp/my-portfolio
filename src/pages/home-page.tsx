import {
  ContactSection,
  FeaturedProjectsSection,
  HeroSection,
  PortfolioAmbientBackground,
  TechStackSection,
  WorkExperienceSection,
} from '@/components/features/portfolio';
import { Footer } from '@/components/organisms';
import { MainLayout } from '@/components/templates';
import { portfolioService } from '@/services';

export default function HomePage() {
  const { name, githubUrl } = portfolioService.getSiteProfile();

  return (
    <MainLayout>
      <PortfolioAmbientBackground />
      <HeroSection />
      <FeaturedProjectsSection />
      <WorkExperienceSection />
      <TechStackSection />
      <ContactSection />
      <Footer ownerName={name} githubUrl={githubUrl} />
    </MainLayout>
  );
}
