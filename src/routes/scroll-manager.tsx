import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

interface LocationScrollState {
  restoreScroll?: boolean;
}

const scrollPositions = new Map<string, number>();

/**
 * Manages scroll position across client-side route transitions:
 * - Forward (`PUSH`/`REPLACE`) navigations start at the top (or `#hash` target).
 * - Back/forward (`POP`) or links with `state={{ restoreScroll: true }}`
 *   restore the last recorded scroll offset for that pathname.
 */
export function ScrollManager() {
  const { pathname, hash, state } = useLocation();
  const navigationType = useNavigationType();
  const currentPathRef = useRef(pathname);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const handleScroll = () => {
      scrollPositions.set(currentPathRef.current, window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useLayoutEffect(() => {
    currentPathRef.current = pathname;

    const shouldRestore =
      navigationType === 'POP' ||
      Boolean((state as LocationScrollState | null)?.restoreScroll);

    if (shouldRestore) {
      const savedY = scrollPositions.get(pathname);
      if (savedY !== undefined) {
        window.scrollTo({ top: savedY, behavior: 'instant' });
        return;
      }
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'instant' });
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, state, navigationType]);

  return null;
}
