import { ArrowLeft, Home } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib';

export interface ServerErrorPageProps {
  error?: Error | null;
  onReset?: () => void;
}

export default function ServerErrorPage({
  error,
  onReset,
}: ServerErrorPageProps) {
  const handleGoHome = () => {
    window.location.assign(ROUTES.HOME);
  };

  const handleBack = () => {
    onReset?.();
    window.history.back();
  };

  return (
    <div className="bg-background text-foreground flex min-h-screen items-center justify-center px-6 py-20 font-sans transition-colors duration-300">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        <span className="font-heading text-destructive text-6xl font-black tracking-tight md:text-8xl">
          500
        </span>

        <h1 className="font-heading mt-4 text-2xl font-bold tracking-tight md:text-3xl">
          Something went <span className="text-primary italic">wrong.</span>
        </h1>

        <p className="text-muted-foreground mt-4 max-w-lg text-base leading-relaxed md:text-lg">
          An unexpected error interrupted this page. You can go back or return
          to the portfolio home page.
        </p>

        {import.meta.env.DEV && error?.message && (
          <div
            role="alert"
            title={error.message}
            className="border-destructive/25 bg-card text-destructive mt-6 inline-block max-w-full truncate rounded-xl border px-4 py-2 text-center font-mono text-xs shadow-2xs"
          >
            {error.message}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" className="gap-2 px-5" onClick={handleGoHome}>
            <Home className="size-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="gap-2 px-5"
            onClick={handleBack}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
