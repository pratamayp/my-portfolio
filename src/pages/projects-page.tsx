import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

import { SectionContainer } from '@/components/atoms';
import { ProjectArchiveCard } from '@/components/features/portfolio';
import { Footer } from '@/components/organisms';
import { MainLayout } from '@/components/templates';
import { Button } from '@/components/ui/button';
import { useProjects } from '@/hooks';
import { ROUTES } from '@/lib';
import { portfolioService } from '@/services';

const SKELETON_COUNT = 4;

export default function ProjectsPage() {
  const { items: projects, isLoading, error } = useProjects();
  const { name, tagline } = portfolioService.getSiteProfile();

  return (
    <MainLayout>
      <SectionContainer
        id="projects"
        className="max-w-6xl pt-7 pb-20 md:pt-8 md:pb-28"
      >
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

        {error ? (
          <div
            role="alert"
            className="border-destructive/30 bg-destructive/5 text-destructive mt-10 rounded-2xl border px-5 py-4 text-sm"
          >
            Unable to load projects: {error}
          </div>
        ) : isLoading ? (
          <div
            aria-busy="true"
            aria-label="Loading projects"
            className="mt-10 flex flex-col gap-5 md:gap-6"
          >
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <div
                key={index}
                className="border-border/60 bg-accent/35 rounded-3xl border p-1.5 sm:p-2"
              >
                <div className="border-border/50 bg-card/60 grid animate-pulse grid-cols-1 overflow-hidden rounded-[1.125rem] border md:min-h-64 md:grid-cols-12">
                  <div className="bg-muted/50 aspect-16/10 w-full md:col-span-5 md:aspect-auto md:h-full" />
                  <div className="border-border/40 flex flex-col justify-between gap-5 border-t p-5 md:col-span-7 md:border-t-0 md:border-l md:p-7">
                    <div>
                      <div className="bg-muted/70 h-6 w-1/3 rounded" />
                      <div className="bg-muted/50 mt-3 h-4 w-full rounded" />
                      <div className="bg-muted/50 mt-2 h-4 w-4/5 rounded" />
                    </div>
                    <div className="flex gap-2">
                      <div className="bg-muted/60 h-5 w-16 rounded-full" />
                      <div className="bg-muted/60 h-5 w-20 rounded-full" />
                      <div className="bg-muted/60 h-5 w-14 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col gap-5 md:gap-6">
            {projects.map((project, index) => (
              <ProjectArchiveCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        )}
      </SectionContainer>

      <Footer ownerName={name} tagline={tagline} />
    </MainLayout>
  );
}
