import { useEffect, useMemo, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';

import { cn } from '@/lib';

export interface HeroDynamicDescriptionProps {
  text: string;
  /** Ordered terms inside `text` to cycle highlights through sequentially. */
  highlightTerms?: readonly string[];
  /** Optional substring to keep together on a single row when space allows. */
  nowrapPhrase?: string;
  /** Delay in seconds before the initial entrance starts. */
  delayOffset?: number;
  /** Interval in milliseconds between sequential term changes. */
  intervalMs?: number;
  className?: string;
}

interface Segment {
  text: string;
  isTerm: boolean;
  termIndex: number;
  inNowrap: boolean;
}

const DEFAULT_HIGHLIGHT_TERMS = [
  'Frontend Engineer',
  'clean code',
  'web',
  'mobile',
  'desktop',
] as const;

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_SWEEP: [number, number, number, number] = [0.22, 1, 0.36, 1];

function splitByTerms(
  text: string,
  terms: readonly string[],
  nowrapPhrase?: string
): readonly Segment[] {
  const phraseIdx = nowrapPhrase ? text.indexOf(nowrapPhrase) : -1;
  const phraseEnd =
    phraseIdx >= 0 && nowrapPhrase ? phraseIdx + nowrapPhrase.length : -1;

  const chunks: Array<{ text: string; inNowrap: boolean }> =
    phraseIdx >= 0 && phraseEnd > phraseIdx
      ? [
          { text: text.slice(0, phraseIdx), inNowrap: false },
          { text: text.slice(phraseIdx, phraseEnd), inNowrap: true },
          { text: text.slice(phraseEnd), inNowrap: false },
        ].filter((c) => c.text.length > 0)
      : [{ text, inNowrap: false }];

  if (terms.length === 0) {
    return chunks.map((c) => ({
      text: c.text,
      isTerm: false,
      termIndex: -1,
      inNowrap: c.inNowrap,
    }));
  }

  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');

  let termCounter = 0;
  const result: Segment[] = [];

  for (const chunk of chunks) {
    const parts = chunk.text.split(regex);
    for (const part of parts) {
      if (part.length === 0) continue;
      const matched = terms.some(
        (term) => term.toLowerCase() === part.toLowerCase()
      );
      if (matched) {
        result.push({
          text: part,
          isTerm: true,
          termIndex: termCounter++,
          inNowrap: chunk.inNowrap,
        });
      } else {
        result.push({
          text: part,
          isTerm: false,
          termIndex: -1,
          inNowrap: chunk.inNowrap,
        });
      }
    }
  }

  return result;
}

function applyTermSweepToDom(
  root: HTMLElement | null,
  activeIndex: number,
  termText: string,
  charCount: number
) {
  if (!root) return;
  const nodes = root.querySelectorAll<HTMLElement>('[data-term-idx]');
  for (let i = 0; i < nodes.length; i++) {
    const el = nodes[i];
    const idx = Number(el.dataset.termIdx);
    const activeSpan = el.querySelector<HTMLElement>('[data-term-active]');
    const restSpan = el.querySelector<HTMLElement>('[data-term-rest]');
    if (!activeSpan || !restSpan) continue;

    if (idx === activeIndex) {
      const clamped = Math.max(0, Math.min(termText.length, charCount));
      activeSpan.textContent = termText.slice(0, clamped);
      restSpan.textContent = termText.slice(clamped);
    } else {
      const full = el.dataset.termText ?? '';
      if (activeSpan.textContent !== '') activeSpan.textContent = '';
      if (restSpan.textContent !== full) restSpan.textContent = full;
    }
  }
}

/**
 * Always-visible description that sequentially cycles through key terms in order,
 * sweeping characters one-by-one into bold italic primary formatting.
 */
export function HeroDynamicDescription({
  text,
  highlightTerms = DEFAULT_HIGHLIGHT_TERMS,
  nowrapPhrase,
  delayOffset = 0.55,
  intervalMs = 2400,
  className,
}: HeroDynamicDescriptionProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const rootRef = useRef<HTMLParagraphElement>(null);
  const lastCountRef = useRef<number>(-1);

  const segments = useMemo(
    () => splitByTerms(text, highlightTerms, nowrapPhrase),
    [highlightTerms, nowrapPhrase, text]
  );
  const termTexts = useMemo(
    () => segments.filter((s) => s.isTerm).map((s) => s.text),
    [segments]
  );

  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const sweepProgress = useMotionValue(0);

  useMotionValueEvent(sweepProgress, 'change', (latest) => {
    if (prefersReducedMotion || activeIndex < 0) return;
    const activeText = termTexts[activeIndex] ?? '';
    const nextCount = Math.floor(latest);
    if (nextCount === lastCountRef.current) return;
    lastCountRef.current = nextCount;
    applyTermSweepToDom(rootRef.current, activeIndex, activeText, nextCount);
  });

  useEffect(() => {
    if (prefersReducedMotion || termTexts.length === 0) return;

    let intervalId: number | undefined;
    const startDelay = window.setTimeout(
      () => {
        setActiveIndex(0);
        intervalId = window.setInterval(() => {
          setActiveIndex((prev) => (prev + 1) % termTexts.length);
        }, intervalMs);
      },
      Math.round((delayOffset + 0.85) * 1000)
    );

    return () => {
      window.clearTimeout(startDelay);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [delayOffset, intervalMs, prefersReducedMotion, termTexts.length]);

  useEffect(() => {
    if (prefersReducedMotion || activeIndex < 0) return;

    const activeText = termTexts[activeIndex] ?? '';
    if (!activeText) return;

    lastCountRef.current = 0;
    sweepProgress.set(0);
    applyTermSweepToDom(rootRef.current, activeIndex, activeText, 0);

    const controls = animate(sweepProgress, activeText.length, {
      duration: Math.max(0.32, activeText.length * 0.045),
      ease: EASE_SWEEP,
    });

    return () => controls.stop();
  }, [activeIndex, prefersReducedMotion, sweepProgress, termTexts]);

  const renderSegment = (segment: Segment, idx: number) => {
    if (!segment.isTerm) {
      return <span key={`seg-${idx}`}>{segment.text}</span>;
    }

    const isActive = !prefersReducedMotion && segment.termIndex === activeIndex;

    return (
      <span
        key={`term-${idx}`}
        data-term-idx={segment.termIndex}
        data-term-text={segment.text}
        className="relative inline-grid items-baseline align-baseline"
      >
        {/* Invisible bold-italic sizer prevents horizontal layout jitter */}
        <span
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 font-semibold italic select-none"
        >
          {segment.text}
        </span>

        <span className="col-start-1 row-start-1">
          <span
            data-term-active=""
            className={cn(
              'transition-colors duration-300',
              isActive
                ? 'text-primary font-semibold italic'
                : 'text-muted-foreground font-normal not-italic'
            )}
          />
          <span
            data-term-rest=""
            className="text-muted-foreground font-normal not-italic"
          >
            {segment.text}
          </span>
        </span>
      </span>
    );
  };

  const leadingSegments = segments.filter((s) => !s.inNowrap);
  const nowrapSegments = segments.filter((s) => s.inNowrap);

  return (
    <motion.p
      ref={rootRef}
      initial={
        prefersReducedMotion
          ? false
          : { opacity: 0, y: '0.5em', filter: 'blur(6px)' }
      }
      animate={{ opacity: 1, y: '0em', filter: 'blur(0px)' }}
      transition={{
        duration: 0.75,
        delay: delayOffset,
        ease: EASE_OUT_EXPO,
      }}
      className={cn('text-center', className)}
    >
      {leadingSegments.map((segment, idx) => renderSegment(segment, idx))}
      {nowrapSegments.length > 0 && (
        <span className="inline-block min-[360px]:whitespace-nowrap">
          {nowrapSegments.map((segment, idx) =>
            renderSegment(segment, leadingSegments.length + idx)
          )}
        </span>
      )}
    </motion.p>
  );
}
