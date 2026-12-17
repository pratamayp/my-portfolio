import { ArrowLeft, Home } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

import { SectionContainer } from '@/components/atoms';
import { MainLayout } from '@/components/templates';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <SectionContainer className="flex min-h-screen max-w-3xl flex-col items-center justify-center py-20 text-center">
        <span className="font-heading text-primary text-6xl font-black tracking-tight md:text-8xl">
          404
        </span>

        <h1 className="font-heading mt-4 text-2xl font-bold tracking-tight md:text-3xl">
          Page not <span className="text-primary italic">found.</span>
        </h1>

        <p className="text-muted-foreground mt-4 max-w-lg font-sans text-base leading-relaxed md:text-lg">
          The route you requested doesn&apos;t exist or may have been moved.
          Double-check the URL or head back to a known page.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            size="lg"
            nativeButton={false}
            className="gap-2 px-5"
            render={<Link to={ROUTES.HOME} />}
          >
            <Home className="size-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="gap-2 px-5"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back</span>
          </Button>
        </div>
      </SectionContainer>
    </MainLayout>
  );
}
