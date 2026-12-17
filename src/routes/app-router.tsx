import { Suspense, lazy } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';

import { ErrorBoundary } from '@/components/organisms';
import { ROUTES } from '@/lib';
import HomePage from '@/pages/home-page';

import { ScrollManager } from './scroll-manager';

const ProjectsPage = lazy(() => import('@/pages/projects-page'));
const ProjectDetailPage = lazy(() => import('@/pages/project-detail-page'));
const LabIndexPage = lazy(() => import('@/pages/lab-index-page'));
const ItalicSweepDemo = lazy(() => import('@/pages/italic-sweep-demo'));
const InversionCircleDemo = lazy(() => import('@/pages/inversion-circle-demo'));
const AnimatedWaveFooterDemo = lazy(
  () => import('@/pages/animated-wave-footer-demo')
);
const LogoVariationsDemo = lazy(() => import('@/pages/logo-variations-demo'));
const NotFoundPage = lazy(() => import('@/pages/not-found-page'));

function RouteFallback() {
  return (
    <div className="bg-background text-muted-foreground flex min-h-screen items-center justify-center font-mono text-sm">
      Loading...
    </div>
  );
}

export function AppRouter() {
  const { pathname } = useLocation();

  return (
    <ErrorBoundary resetKey={pathname}>
      <Suspense fallback={<RouteFallback />}>
        <ScrollManager />
        <Routes>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.PROJECTS} element={<ProjectsPage />} />
          <Route path={ROUTES.PROJECT_DETAIL} element={<ProjectDetailPage />} />
          <Route path={ROUTES.LAB} element={<LabIndexPage />} />
          <Route path={ROUTES.LAB_ITALIC_SWEEP} element={<ItalicSweepDemo />} />
          <Route
            path={ROUTES.LAB_INVERSION_CIRCLE}
            element={<InversionCircleDemo />}
          />
          <Route
            path={ROUTES.LAB_ANIMATED_WAVE_FOOTER}
            element={<AnimatedWaveFooterDemo />}
          />
          <Route
            path={ROUTES.LAB_LOGO_VARIATIONS}
            element={<LogoVariationsDemo />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
