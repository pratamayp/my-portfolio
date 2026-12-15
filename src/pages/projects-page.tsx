import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { SectionContainer } from '@/components/atoms';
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
      <SectionContainer className="max-w-5xl pt-7 pb-20 md:pt-8 md:pb-28">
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
          <span className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
            Archive · Dummy Page
          </span>
          <h1 className="font-heading mt-2 text-3xl font-bold tracking-tight md:text-5xl">
            All <span className="text-primary italic">Projects.</span>
          </h1>
          <p className="text-muted-foreground mt-3 max-w-2xl font-sans text-base leading-relaxed">
            Placeholder projects index page. Filterable categories, full case
            studies, and extended archive entries will live here.
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="border-border/80 bg-card text-card-foreground flex flex-col justify-between rounded-2xl border p-6 shadow-xs"
            >
              <div>
                <div className="text-muted-foreground flex items-center justify-between font-mono text-xs">
                  <span>{project.platform ?? 'Project'}</span>
                  {project.year && <span>{project.year}</span>}
                </div>
                <h2 className="font-heading mt-3 text-xl font-bold tracking-tight">
                  {project.title}
                </h2>
                <p className="text-muted-foreground mt-2 font-sans text-sm leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <ul className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <li
                      key={tag}
                      className="bg-secondary/15 text-secondary border-secondary/25 rounded-full border px-2.5 py-0.5 font-mono text-[11px] dark:text-emerald-400"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <Button
                  variant="outline"
                  size="sm"
                  nativeButton={false}
                  className="group/detail"
                  render={<Link to={`${ROUTES.PROJECTS}/${project.slug}`} />}
                >
                  <span>View details</span>
                  <ArrowRight
                    data-icon="inline-end"
                    className="transition-transform duration-150 ease-out group-hover/detail:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </article>
          ))}
        </div>
      </SectionContainer>

      <Footer ownerName={name} tagline={tagline} />
    </MainLayout>
  );
}
