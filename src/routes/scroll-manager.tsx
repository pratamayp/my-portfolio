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
 *   restore the last recorded scroll offset for that pathname, re-aligning
 *   via ResizeObserver while async data finishes loading.
 */
export function ScrollManager() {
  const { pathname, hash, state } = useLocation();
  const navigationType = useNavigationType();
  const currentPathRef = useRef(pathname);
  const isRestoringRef = useRef(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const handleScroll = () => {
      if (isRestoringRef.current) return;
      scrollPositions.set(currentPathRef.current, window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useLayoutEffect(() => {
    const prevPath = currentPathRef.current;
    currentPathRef.current = pathname;

    // In-page `#section` anchor clicks on the same route fire `popstate` (`POP`)
    // in browsers; let native `scroll-behavior: smooth` handle them instead of
    // restoring the previous scroll offset.
    if (pathname === prevPath && hash) {
      return;
    }

    const shouldRestore =
      navigationType === 'POP' ||
      Boolean((state as LocationScrollState | null)?.restoreScroll);

    if (shouldRestore) {
      const savedY = scrollPositions.get(pathname);
      if (savedY !== undefined) {
        if (savedY <= 0) {
          window.scrollTo({ top: 0, behavior: 'instant' });
          return;
        }

        isRestoringRef.current = true;
        const prevOverflowAnchor =
          document.documentElement.style.overflowAnchor;
        document.documentElement.style.overflowAnchor = 'none';
        window.scrollTo({ top: savedY, behavior: 'instant' });

        let isActive = true;
        const cleanup = () => {
          if (!isActive) return;
          isActive = false;
          isRestoringRef.current = false;
          document.documentElement.style.overflowAnchor = prevOverflowAnchor;
          resizeObserver.disconnect();
          window.clearTimeout(timeoutId);
          window.removeEventListener('wheel', cleanup);
          window.removeEventListener('touchstart', cleanup);
          window.removeEventListener('pointerdown', cleanup);
          window.removeEventListener('keydown', cleanup);
        };

        const resizeObserver = new ResizeObserver(() => {
          if (!isActive) return;
          window.scrollTo({ top: savedY, behavior: 'instant' });
        });
        resizeObserver.observe(document.documentElement);

        const timeoutId = window.setTimeout(cleanup, 2500);
        window.addEventListener('wheel', cleanup, { passive: true });
        window.addEventListener('touchstart', cleanup, { passive: true });
        window.addEventListener('pointerdown', cleanup, { passive: true });
        window.addEventListener('keydown', cleanup, { passive: true });

        return cleanup;
      }
    }

    if (hash) {
      const targetId = hash.slice(1);
      const scrollToTarget = () => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'instant' });
          return true;
        }
        return false;
      };

      scrollToTarget();

      // Re-align while async sections above the target finish loading/resizing,
      // but stop immediately if the user starts interacting or after 2.5s.
      let isActive = true;
      const cleanup = () => {
        if (!isActive) return;
        isActive = false;
        resizeObserver.disconnect();
        mutationObserver.disconnect();
        window.clearTimeout(timeoutId);
        window.removeEventListener('wheel', cleanup);
        window.removeEventListener('touchstart', cleanup);
        window.removeEventListener('pointerdown', cleanup);
        window.removeEventListener('keydown', cleanup);
      };

      const resizeObserver = new ResizeObserver(() => {
        if (isActive) scrollToTarget();
      });
      resizeObserver.observe(document.documentElement);

      const mutationObserver = new MutationObserver(() => {
        if (isActive && scrollToTarget()) {
          mutationObserver.disconnect();
        }
      });
      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });

      const timeoutId = window.setTimeout(cleanup, 2500);
      window.addEventListener('wheel', cleanup, { passive: true });
      window.addEventListener('touchstart', cleanup, { passive: true });
      window.addEventListener('pointerdown', cleanup, { passive: true });
      window.addEventListener('keydown', cleanup, { passive: true });

      return cleanup;
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, state, navigationType]);

  return null;
}
