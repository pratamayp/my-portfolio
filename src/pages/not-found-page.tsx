import { Link } from 'react-router-dom';

import { MainLayout } from '@/components/templates';
import { ROUTES } from '@/lib';

export default function NotFoundPage() {
  return (
    <MainLayout>
      <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 text-center">
        <span className="text-primary font-mono text-xs tracking-widest uppercase">
          404
        </span>
        <h1 className="font-heading mt-2 text-3xl font-bold md:text-4xl">
          Page not found
        </h1>
        <p className="text-muted-foreground mt-3 text-sm md:text-base">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to={ROUTES.HOME}
          className="bg-primary text-primary-foreground hover:bg-primary-hover mt-6 inline-flex items-center rounded-lg px-5 py-2.5 text-sm font-medium shadow-xs transition-all active:scale-[0.98]"
        >
          Back to Portfolio
        </Link>
      </div>
    </MainLayout>
  );
}
