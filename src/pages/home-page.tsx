import {
  HeroSection,
  PortfolioAmbientBackground,
} from '@/components/features/portfolio';
import { MainLayout } from '@/components/templates';

export default function HomePage() {
  return (
    <MainLayout>
      <PortfolioAmbientBackground />
      <HeroSection />
    </MainLayout>
  );
}
