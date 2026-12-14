import { Fragment, useLayoutEffect, useMemo, useRef } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';

import { cn } from '@/lib';

export interface HeroSweepTextProps {
  /** Statement supporting `*emphasis*` italic sweep and `\n` line breaks. */
  text: string;
  /** Semantic element to render. */
  as?: 'h1' | 'p';
  /** Base delay in seconds before word entrance begins. */
  delayOffset?: number;
  /** Stagger interval in seconds between consecutive words. */
  wordStagger?: number;
  /**
   * Synchronized cycle duration in seconds for forward `Y -> .` italic sweep
   * (0..0.18 upright->italic, 0.18..0.58 hold, 0.58..0.76 italic->upright, 0.76..1 rest).
   */
  syncCycleDuration?: number;
  /** Initial delay in seconds before the synchronized sweep cycle starts. */
  syncCycleDelay?: number;
  /** Tailwind classes for the emphasized italic characters. */
  emClassName?: string;
  className?: string;
}

type WordToken = {
  kind: 'word';
  text: string;
  emStart: number;
  emEnd: number;
  emOffset: number;
  order: number;
};

type BreakToken = {
  kind: 'break';
};

type HeroToken = WordToken | BreakToken;

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

function parseHeroStatement(text: string): {
  tokens: HeroToken[];
  totalEmChars: number;
} {
  const tokens: HeroToken[] = [];
  let inEmphasis = false;
  let cur = '';
  let emStart = -1;
  let emEnd = -1;
  let order = 0;
  let totalEmChars = 0;

  const flush = () => {
    if (cur.length > 0) {
      const start = emStart < 0 ? 0 : emStart;
      const end = emStart < 0 ? 0 : emEnd;
      const emLen = end - start;
      tokens.push({
        kind: 'word',
        text: cur,
        emStart: start,
        emEnd: end,
        emOffset: totalEmChars,
        order: order++,
      });
      totalEmChars += emLen;
    }
    cur = '';
    emStart = -1;
    emEnd = -1;
  };

  for (const ch of text) {
    if (ch === '*') {
      inEmphasis = !inEmphasis;
      continue;
    }
    if (ch === '\n') {
      flush();
      tokens.push({ kind: 'break' });
      continue;
    }
    if (ch === ' ' || ch === '\t' || ch === '\r') {
      flush();
      continue;
    }
    if (inEmphasis) {
      if (emStart < 0) emStart = cur.length;
      emEnd = cur.length + ch.length;
    }
    cur += ch;
  }
  flush();

  return { tokens, totalEmChars };
}

function stripMarkersForScreenReader(text: string): string {
  return text.replace(/\*/g, '').replace(/\s+/g, ' ').trim();
}

/**
 * Applies forward left-to-right sweep state:
 * - phase 'to-italic': [lead="", ital=0..count, rest=count..len]
 * - phase 'to-upright': [lead=0..count, ital=count..len, rest=""]
 */
function applyForwardSweepToDom(
  root: HTMLElement | null,
  emWords: readonly WordToken[],
  phase: 'to-italic' | 'to-upright',
  count: number
) {
  if (!root) return;
  const nodes = root.querySelectorAll<HTMLElement>('[data-em-word]');
  for (let i = 0; i < nodes.length; i++) {
    const word = emWords[i];
    if (!word) continue;
    const el = nodes[i];
    const lead = el.querySelector<HTMLElement>('[data-em-lead]');
    const ital = el.querySelector<HTMLElement>('[data-em-ital]');
    const rest = el.querySelector<HTMLElement>('[data-em-rest]');
    if (!lead || !ital || !rest) continue;

    const emSlice = word.text.slice(word.emStart, word.emEnd);
    const localCount = Math.max(
      0,
      Math.min(emSlice.length, count - word.emOffset)
    );

    if (phase === 'to-italic') {
      lead.textContent = '';
      ital.textContent = emSlice.slice(0, localCount);
      rest.textContent = emSlice.slice(localCount);
    } else {
      lead.textContent = emSlice.slice(0, localCount);
      ital.textContent = emSlice.slice(localCount);
      rest.textContent = '';
    }
  }
}

function getCycleSweepState(
  progress: number,
  totalEmChars: number
): { phase: 'to-italic' | 'to-upright'; count: number } {
  if (progress <= 0.18) {
    const u = clamp01(progress / 0.18);
    return { phase: 'to-italic', count: Math.floor(u * totalEmChars) };
  }
  if (progress <= 0.58) {
    return { phase: 'to-italic', count: totalEmChars };
  }
  if (progress <= 0.76) {
    const u = clamp01((progress - 0.58) / 0.18);
    return { phase: 'to-upright', count: Math.floor(u * totalEmChars) };
  }
  return { phase: 'to-italic', count: 0 };
}

/**
 * Kinetic statement with blurred word rise and forward left-to-right italic sweep
 * synchronized with the hero separator bar.
 */
export function HeroSweepText({
  text,
  as = 'p',
  delayOffset = 0,
  wordStagger = 0.06,
  syncCycleDuration = 7.2,
  syncCycleDelay = 1.2,
  emClassName = 'text-primary italic',
  className,
}: HeroSweepTextProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const containerRef = useRef<HTMLDivElement>(null);
  const lastStateKeyRef = useRef<string>('');

  const { tokens, totalEmChars } = useMemo(
    () => parseHeroStatement(text),
    [text]
  );
  const emWords = useMemo(
    () =>
      tokens.filter(
        (token): token is WordToken =>
          token.kind === 'word' && token.emEnd > token.emStart
      ),
    [tokens]
  );
  const spokenText = useMemo(() => stripMarkersForScreenReader(text), [text]);

  const cycleProgress = useMotionValue(0);

  useMotionValueEvent(cycleProgress, 'change', (latest) => {
    if (prefersReducedMotion || totalEmChars === 0) return;
    const { phase, count } = getCycleSweepState(latest, totalEmChars);
    const key = `${phase}:${count}`;
    if (key === lastStateKeyRef.current) return;
    lastStateKeyRef.current = key;
    applyForwardSweepToDom(containerRef.current, emWords, phase, count);
  });

  useLayoutEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    let alive = true;
    const lockEmphasizedWidths = () => {
      if (!alive) return;
      const nodes = root.querySelectorAll<HTMLElement>('[data-em-word]');
      for (let i = 0; i < nodes.length; i++) {
        const word = emWords[i];
        if (!word) continue;
        const el = nodes[i];
        const lead = el.querySelector<HTMLElement>('[data-em-lead]');
        const ital = el.querySelector<HTMLElement>('[data-em-ital]');
        const rest = el.querySelector<HTMLElement>('[data-em-rest]');
        if (!lead || !ital || !rest) continue;

        const emSlice = word.text.slice(word.emStart, word.emEnd);
        const prevLead = lead.textContent;
        const prevItal = ital.textContent;
        const prevRest = rest.textContent;

        el.style.minWidth = '';
        lead.textContent = '';
        ital.textContent = '';
        rest.textContent = emSlice;
        const uprightWidth = el.getBoundingClientRect().width;

        lead.textContent = '';
        ital.textContent = emSlice;
        rest.textContent = '';
        const italicWidth = el.getBoundingClientRect().width;

        lead.textContent = prevLead;
        ital.textContent = prevItal;
        rest.textContent = prevRest;
        el.style.minWidth = `${Math.ceil(Math.max(uprightWidth, italicWidth))}px`;
      }
    };

    lockEmphasizedWidths();

    const fonts = document.fonts;
    if (fonts?.ready) {
      fonts.ready.then(lockEmphasizedWidths);
    }

    const ro =
      typeof ResizeObserver === 'function'
        ? new ResizeObserver(lockEmphasizedWidths)
        : null;
    if (ro) ro.observe(root);

    if (prefersReducedMotion || totalEmChars === 0) {
      lastStateKeyRef.current = `to-italic:${totalEmChars}`;
      applyForwardSweepToDom(root, emWords, 'to-italic', totalEmChars);
      return () => {
        alive = false;
        ro?.disconnect();
      };
    }

    lastStateKeyRef.current = 'to-italic:0';
    applyForwardSweepToDom(root, emWords, 'to-italic', 0);
    cycleProgress.set(0);

    const controls = animate(cycleProgress, 1, {
      duration: syncCycleDuration,
      delay: syncCycleDelay,
      repeat: Infinity,
      ease: 'linear',
    });

    return () => {
      alive = false;
      ro?.disconnect();
      controls.stop();
    };
  }, [
    cycleProgress,
    emWords,
    prefersReducedMotion,
    syncCycleDelay,
    syncCycleDuration,
    totalEmChars,
  ]);

  const Component = as;

  return (
    <Component ref={containerRef} className={cn('text-center', className)}>
      <span className="sr-only">{spokenText}</span>
      <span aria-hidden="true">
        {tokens.map((token, idx) => {
          if (token.kind === 'break') {
            return <br key={`br-${idx}`} />;
          }

          const hasEmphasis = token.emEnd > token.emStart;
          const prefix = hasEmphasis ? token.text.slice(0, token.emStart) : '';
          const emBody = hasEmphasis
            ? token.text.slice(token.emStart, token.emEnd)
            : '';
          const suffix = hasEmphasis ? token.text.slice(token.emEnd) : '';

          return (
            <Fragment key={`word-${idx}`}>
              <motion.span
                data-em-word={hasEmphasis ? '' : undefined}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: '0.6em', filter: 'blur(6px)' }
                }
                animate={{ opacity: 1, y: '0em', filter: 'blur(0px)' }}
                transition={{
                  duration: 0.68,
                  delay: delayOffset + token.order * wordStagger,
                  ease: EASE_OUT_EXPO,
                }}
                className="inline-block whitespace-nowrap"
              >
                {hasEmphasis ? (
                  <>
                    {prefix}
                    <span data-em-lead="" />
                    <span data-em-ital="" className={emClassName}>
                      {prefersReducedMotion ? emBody : ''}
                    </span>
                    <span data-em-rest="">
                      {prefersReducedMotion ? '' : emBody}
                    </span>
                    {suffix}
                  </>
                ) : (
                  token.text
                )}
              </motion.span>{' '}
            </Fragment>
          );
        })}
      </span>
    </Component>
  );
}
