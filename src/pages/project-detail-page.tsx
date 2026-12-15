import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

import { SectionContainer } from '@/components/atoms';
import { Footer } from '@/components/organisms';
import { MainLayout } from '@/components/templates';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib';
import { portfolioService } from '@/services';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { name, tagline } = portfolioService.getSiteProfile();
  const project = portfolioService
    .getFeaturedProjects()
    .find((item) => item.slug === slug);

  return (
    <MainLayout>
      <SectionContainer className="max-w-4xl pt-7 pb-20 md:pt-8 md:pb-28">
        <div className="mb-6 flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            className="text-muted-foreground hover:text-foreground -ml-2.5 gap-1.5"
            render={
              <Link to={ROUTES.PROJECTS} state={{ restoreScroll: true }} />
            }
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>All Projects</span>
          </Button>
        </div>

        {project ? (
          <article className="space-y-8">
            <header className="border-border/70 border-b pb-8">
              <div className="text-muted-foreground flex flex-wrap items-center gap-3 font-mono text-xs uppercase">
                <span>Dummy Project Detail</span>
                {project.platform && <span>· {project.platform}</span>}
                {project.year && <span>· {project.year}</span>}
                {project.role && <span>· {project.role}</span>}
              </div>

              <h1 className="font-heading mt-3 text-3xl font-bold tracking-tight md:text-5xl">
                {project.title}
              </h1>

              <p className="text-muted-foreground mt-4 font-sans text-base leading-relaxed md:text-lg">
                {project.summary}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="bg-secondary/15 text-secondary border-secondary/25 rounded-full border px-3 py-1 font-mono text-xs dark:text-emerald-400"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </header>

            {project.imageUrl && (
              <div className="border-border/70 bg-muted/40 overflow-hidden rounded-2xl border">
                <img
                  src={project.imageUrl}
                  alt={`${project.title} preview`}
                  className="aspect-video w-full object-cover"
                />
              </div>
            )}

            <div className="border-border/70 bg-card text-card-foreground rounded-2xl border p-6 md:p-8">
              <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
                Placeholder Case Study
              </p>
              <p className="text-muted-foreground mt-3 font-sans text-sm leading-relaxed md:text-base">
                This is a dummy detail page for{' '}
                <span className="text-foreground font-medium">
                  {project.title}
                </span>{' '}
                (slug: <code>{project.slug}</code>). Problem statement,
                architecture notes, and visual walkthroughs can be added here
                later.
              </p>
            </div>
          </article>
        ) : (
          <div className="border-border/70 bg-card rounded-2xl border p-8 text-center">
            <h1 className="font-heading text-2xl font-bold">
              Project not found
            </h1>
            <p className="text-muted-foreground mt-2 font-sans text-sm">
              No project matched the slug <code>{slug}</code>.
            </p>
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              className="mt-6"
              render={
                <Link to={ROUTES.PROJECTS} state={{ restoreScroll: true }} />
              }
            >
              Browse all projects
            </Button>
          </div>
        )}
      </SectionContainer>

      <Footer ownerName={name} tagline={tagline} />
    </MainLayout>
  );
}
