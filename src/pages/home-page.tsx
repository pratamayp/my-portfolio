import {
  ContactSection,
  FeaturedProjectsSection,
  HeroSection,
  PortfolioAmbientBackground,
  TechStackSection,
  WorkExperienceSection,
} from '@/components/features/portfolio';
import { Footer, Navbar } from '@/components/organisms';
import { MainLayout } from '@/components/templates';
import { useTheme } from '@/hooks';
import { portfolioService } from '@/services';

export default function HomePage() {
  const { name, tagline } = portfolioService.getSiteProfile();
  const navItems = portfolioService.getNavItems();
  const { isDark, toggleTheme } = useTheme();

  return (
    <MainLayout
      showFloatingThemeToggle={false}
      header={
        <Navbar
          brandName={name}
          navItems={navItems}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />
      }
    >
      <PortfolioAmbientBackground />
      <HeroSection />
      <FeaturedProjectsSection />
      <WorkExperienceSection />
      <TechStackSection />
      <ContactSection />
      <Footer ownerName={name} tagline={tagline} />
    </MainLayout>
  );
}
