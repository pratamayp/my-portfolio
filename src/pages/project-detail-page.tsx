import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link, useLocation, useParams } from 'react-router-dom';

import { GitHubIcon, SectionContainer } from '@/components/atoms';
import { Footer } from '@/components/organisms';
import { MainLayout } from '@/components/templates';
import { Button } from '@/components/ui/button';
import { useProject } from '@/hooks';
import { ROUTES } from '@/lib';
import { portfolioService } from '@/services';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const from = (location.state as { from?: 'home' | 'projects' } | null)?.from;
  const isFromHome = from === 'home';
  const backTarget = isFromHome ? ROUTES.HOME : ROUTES.PROJECTS;
  const backLabel = isFromHome ? 'Back to Home' : 'All Projects';

  const { name, tagline } = portfolioService.getSiteProfile();
  const { project, isLoading, error } = useProject(slug);

  const hasLiveUrl = Boolean(project?.liveUrl && project.liveUrl !== '#');
  const hasRepoUrl = Boolean(project?.repoUrl && project.repoUrl !== '#');

  return (
    <MainLayout>
      <SectionContainer
        id="projects"
        className="max-w-6xl pt-7 pb-20 md:pt-8 md:pb-28"
      >
        <div className="mb-6 flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            className="text-muted-foreground hover:text-foreground -ml-2.5 gap-1.5"
            render={<Link to={backTarget} state={{ restoreScroll: true }} />}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>{backLabel}</span>
          </Button>
        </div>

        {error ? (
          <div
            role="alert"
            className="border-destructive/30 bg-destructive/5 text-destructive rounded-2xl border px-5 py-4 text-sm"
          >
            Unable to load project: {error}
          </div>
        ) : isLoading ? (
          <div
            aria-busy="true"
            aria-label="Loading project details"
            className="animate-pulse space-y-8"
          >
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="bg-muted/70 h-10 w-2/3 rounded-lg md:h-12" />
                <div className="bg-muted/50 h-5 w-full max-w-2xl rounded" />
                <div className="bg-muted/50 h-5 w-4/5 max-w-xl rounded" />
              </div>

              <div className="border-border/70 grid grid-cols-2 gap-x-6 gap-y-4 border-y py-5 sm:grid-cols-3">
                {Array.from({ length: 3 }, (_, index) => (
                  <div key={index} className="space-y-2">
                    <div className="bg-muted/50 h-3 w-16 rounded" />
                    <div className="bg-muted/70 h-4 w-28 rounded" />
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  <div className="bg-muted/60 h-7 w-20 rounded-full" />
                  <div className="bg-muted/60 h-7 w-24 rounded-full" />
                  <div className="bg-muted/60 h-7 w-18 rounded-full" />
                  <div className="bg-muted/60 h-7 w-22 rounded-full" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-muted/60 h-8 w-20 rounded-md" />
                  <div className="bg-muted/60 h-8 w-24 rounded-md" />
                </div>
              </div>
            </div>

            {/* Cover image skeleton matching the double-bezel frame */}
            <div className="border-border/80 bg-accent/45 dark:bg-accent/25 rounded-3xl border p-1.5 sm:p-2">
              <div className="border-border/60 bg-muted/50 aspect-video w-full rounded-[1.125rem] border" />
            </div>
          </div>
        ) : project ? (
          <article className="space-y-8">
            <header className="space-y-6">
              <div className="space-y-3">
                <h1 className="font-heading text-3xl font-bold tracking-tight md:text-5xl">
                  {project.title}
                </h1>
                <p className="text-muted-foreground max-w-2xl font-sans text-base leading-relaxed md:text-lg">
                  {project.summary}
                </p>
              </div>

              <dl className="border-border/70 grid grid-cols-2 gap-x-6 gap-y-4 border-y py-5 sm:grid-cols-3">
                {project.role && (
                  <div>
                    <dt className="text-muted-foreground font-mono text-[11px] tracking-wider uppercase">
                      Role
                    </dt>
                    <dd className="text-foreground mt-1 font-sans text-sm font-medium">
                      {project.role}
                    </dd>
                  </div>
                )}
                {project.platform && (
                  <div>
                    <dt className="text-muted-foreground font-mono text-[11px] tracking-wider uppercase">
                      Platform
                    </dt>
                    <dd className="text-foreground mt-1 font-sans text-sm font-medium">
                      {project.platform}
                    </dd>
                  </div>
                )}
                {project.year && (
                  <div>
                    <dt className="text-muted-foreground font-mono text-[11px] tracking-wider uppercase">
                      Year
                    </dt>
                    <dd className="text-foreground mt-1 font-sans text-sm font-medium">
                      {project.year}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <ul
                  aria-label={`${project.title} technologies`}
                  className="flex flex-wrap gap-2"
                >
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="bg-secondary/15 text-secondary border-secondary/25 rounded-full border px-3 py-1 font-mono text-xs dark:text-emerald-400"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {(hasRepoUrl || hasLiveUrl) && (
                  <div className="flex items-center gap-2">
                    {hasRepoUrl && (
                      <Button
                        variant="ghost"
                        size="sm"
                        nativeButton={false}
                        render={
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} source code on GitHub`}
                          />
                        }
                      >
                        <GitHubIcon
                          data-icon="inline-start"
                          aria-hidden="true"
                        />
                        <span>Code</span>
                      </Button>
                    )}
                    {hasLiveUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        nativeButton={false}
                        className="group/link"
                        render={
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                      >
                        <span>Visit live</span>
                        <ArrowUpRight
                          data-icon="inline-end"
                          className="transition-transform duration-150 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </header>

            {project.imageUrl && (
              <div className="border-border/80 bg-accent/45 dark:bg-accent/25 rounded-3xl border p-1.5 sm:p-2">
                <div className="border-border/60 bg-muted/40 overflow-hidden rounded-[1.125rem] border">
                  <img
                    src={project.imageUrl}
                    alt={`${project.title} preview`}
                    className="aspect-video w-full object-cover"
                  />
                </div>
              </div>
            )}

            {project.galleryImages && project.galleryImages.length > 0 && (
              <section
                aria-label={`${project.title} gallery`}
                className="space-y-4"
              >
                <h2 className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
                  Gallery
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.galleryImages.map((imageUrl, index) => (
                    <div
                      key={`${imageUrl}-${index}`}
                      className="border-border/80 bg-accent/45 dark:bg-accent/25 rounded-2xl border p-1.5"
                    >
                      <div className="border-border/60 bg-muted/40 overflow-hidden rounded-xl border">
                        <img
                          src={imageUrl}
                          alt={`${project.title} screenshot ${index + 1}`}
                          loading="lazy"
                          className="aspect-video w-full object-cover"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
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
