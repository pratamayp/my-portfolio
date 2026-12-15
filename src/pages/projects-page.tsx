import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

import { SectionContainer } from '@/components/atoms';
import { ProjectArchiveCard } from '@/components/features/portfolio';
import { Footer } from '@/components/organisms';
import { MainLayout } from '@/components/templates';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib';
import { portfolioService } from '@/services';

export default function ProjectsPage() {
  const projects = portfolioService.getFeaturedProjects();
  const { name, tagline } = portfolioService.getSiteProfile();

  return (
    <MainLayout>
      <SectionContainer className="max-w-6xl pt-7 pb-20 md:pt-8 md:pb-28">
        <div className="mb-6">
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            className="text-muted-foreground hover:text-foreground -ml-2.5 gap-1.5"
            render={<Link to={ROUTES.HOME} state={{ restoreScroll: true }} />}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Button>
        </div>

        <header className="border-border/70 border-b pb-8">
          <h1 className="font-heading text-3xl font-bold tracking-tight md:text-5xl">
            All <span className="text-primary italic">Projects.</span>
          </h1>
          <p className="text-muted-foreground mt-3 max-w-2xl font-sans text-base leading-relaxed">
            A complete index of apps, tools, and systems shipped across web,
            mobile, and desktop.
          </p>
        </header>

        <div className="mt-10 flex flex-col gap-5 md:gap-6">
          {projects.map((project, index) => (
            <ProjectArchiveCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </SectionContainer>

      <Footer ownerName={name} tagline={tagline} />
    </MainLayout>
  );
}
