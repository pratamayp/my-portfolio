import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import { LabLayout } from '@/components/templates';
import { portfolioService } from '@/services';

export default function LabIndexPage() {
  const experiments = portfolioService.getLabExperiments();

  return (
    <LabLayout backToLab={false}>
      <main className="bg-background text-foreground min-h-screen px-6 pt-28 pb-16 md:px-10">
        <div className="mx-auto max-w-4xl space-y-8">
          <div className="border-border border-b pb-6">
            <span className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
              Reference Archive
            </span>
            <h1 className="font-heading mt-2 text-3xl font-bold md:text-4xl">
              Design &amp; Interaction Lab
            </h1>
            <p className="text-muted-foreground mt-2 text-sm md:text-base">
              Isolated visual, brand, scroll, and typography experiments kept
              for reference.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {experiments.map((experiment) => (
              <Link
                key={experiment.id}
                to={experiment.path}
                className="group border-border/80 bg-card text-card-foreground hover:border-primary/50 flex flex-col justify-between rounded-2xl border p-6 shadow-xs transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-heading text-xl font-bold">
                      {experiment.title}
                    </h2>
                    <ArrowUpRight
                      className="text-muted-foreground group-hover:text-primary size-5 shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                    {experiment.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {experiment.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-secondary/15 text-secondary border-secondary/25 rounded-full border px-2.5 py-0.5 font-mono text-xs dark:text-emerald-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </LabLayout>
  );
}
