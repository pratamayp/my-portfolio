import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Globe, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

import { GitHubIcon, LinkedInIcon, SectionContainer } from '@/components/atoms';
import { Button } from '@/components/ui/button';
import { portfolioService } from '@/services';

const EASE_GLYPH: [number, number, number, number] = [0.32, 0.72, 0, 1];

function SocialPlatformIcon({ label }: { label: string }) {
  const normalized = label.toLowerCase();
  if (normalized === 'github') {
    return <GitHubIcon className="size-4 shrink-0" aria-hidden="true" />;
  }
  if (normalized === 'linkedin') {
    return <LinkedInIcon className="size-4 shrink-0" aria-hidden="true" />;
  }
  return <Globe className="size-4 shrink-0" aria-hidden="true" />;
}

/**
 * Closing portfolio section featuring direct email actions (mailto + one-click copy)
 * and social channel links inside a double-bezel Timber surface.
 */
export function ContactSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { email, socials } = portfolioService.getSiteProfile();
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== undefined) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (resetTimerRef.current !== undefined) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <SectionContainer
      id="contact"
      className="relative z-10 scroll-mt-24 py-20 md:scroll-mt-28 md:py-28"
    >
      <motion.div
        initial={
          prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }
        }
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.55, ease: EASE_GLYPH }}
        className="border-border/80 bg-accent/45 dark:bg-accent/25 mx-auto max-w-4xl rounded-3xl border p-1.5 sm:p-2"
      >
        <div className="border-border/60 bg-card text-card-foreground flex flex-col items-center rounded-[1.125rem] border px-6 py-10 text-center shadow-[inset_0_1px_0_oklch(1_0_0/0.55)] md:px-12 md:py-14 dark:shadow-[inset_0_1px_0_oklch(1_0_0/0.06)]">
          <h2 className="font-heading text-foreground pb-1 text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.18] font-normal tracking-tight">
            Let&apos;s <span className="text-primary italic">Connect.</span>
          </h2>

          <p className="text-muted-foreground mt-2 max-w-2xl font-sans text-[clamp(0.95rem,1.4vw,1.125rem)] leading-[1.65]">
            Have a project in mind, a role to discuss, or just want to say
            hello?{' '}
            <span className="whitespace-nowrap">My inbox is always open.</span>
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="default"
              size="lg"
              nativeButton={false}
              className="gap-2 px-5"
              render={<a href={`mailto:${email}`} />}
            >
              <Mail className="size-4 shrink-0" aria-hidden="true" />
              <span>Send an Email</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="border-border bg-background/80 hover:border-primary/45 hover:bg-accent/60 dark:bg-background/60 dark:hover:bg-accent/50 px-5 font-mono text-xs sm:text-sm"
            >
              <span className="grid items-center justify-items-center">
                <motion.span
                  aria-hidden={copied}
                  initial={false}
                  animate={{
                    opacity: copied ? 0 : 1,
                    scale: copied ? 0.96 : 1,
                  }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.18, ease: EASE_GLYPH }
                  }
                  className="col-start-1 row-start-1 inline-flex items-center gap-2"
                >
                  <Copy className="size-4 shrink-0" aria-hidden="true" />
                  <span>{email}</span>
                </motion.span>

                <motion.span
                  aria-hidden={!copied}
                  initial={false}
                  animate={{
                    opacity: copied ? 1 : 0,
                    scale: copied ? 1 : 0.96,
                  }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.18, ease: EASE_GLYPH }
                  }
                  className="col-start-1 row-start-1 inline-flex items-center gap-2"
                >
                  <Check
                    className="text-success size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Copied!</span>
                </motion.span>
              </span>
            </Button>
          </div>

          {socials.length > 0 && (
            <div className="border-border/60 mt-10 flex w-full max-w-lg flex-wrap items-center justify-center gap-3 border-t pt-8">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border-border/80 bg-background/75 text-foreground hover:border-primary/45 hover:text-primary focus-visible:ring-ring/50 inline-flex items-center gap-2.5 rounded-full border px-4 py-2 font-sans text-sm font-medium transition-all duration-150 ease-out focus-visible:ring-3 focus-visible:outline-none active:translate-y-px active:scale-[0.97]"
                >
                  <SocialPlatformIcon label={social.label} />
                  <span>{social.label}</span>
                  <ArrowUpRight
                    className="text-muted-foreground group-hover:text-primary size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </SectionContainer>
  );
}
