import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

import { BrandLogo, buildLogoSvgMarkup } from '@/components/atoms';
import type { BrandLogoProps } from '@/components/atoms';
import { ThemeToggle } from '@/components/molecules';
import { useTheme } from '@/hooks';
import { cn } from '@/lib';

interface LogoVariation {
  id: string;
  name: string;
  subtitle: string;
  tokens: readonly string[];
  logoProps: BrandLogoProps;
  exportColors: {
    light: Parameters<typeof buildLogoSvgMarkup>[0];
    dark: Parameters<typeof buildLogoSvgMarkup>[0];
  };
}

const LOGO_VARIATIONS: readonly LogoVariation[] = [
  {
    id: 'timber-pine',
    name: 'Timber & Pine',
    subtitle:
      'Signature brand pairing. Outer P in roasted walnut framing an inner r in botanical pine.',
    tokens: ['P: --primary', 'r: --secondary'],
    logoProps: {
      pFill: 'var(--primary)',
      rFill: 'var(--secondary)',
    },
    exportColors: {
      light: { pFill: '#984B20', rFill: '#3B5B43' },
      dark: { pFill: '#D27633', rFill: '#38483B' },
    },
  },
  {
    id: 'timber-ochre',
    name: 'Timber & Ochre',
    subtitle:
      'Warm roasted walnut outer P paired with an inner r in sunlit golden loam.',
    tokens: ['P: --primary', 'r: --tertiary'],
    logoProps: {
      pFill: 'var(--primary)',
      rFill: 'var(--tertiary)',
    },
    exportColors: {
      light: { pFill: '#984B20', rFill: '#C98428' },
      dark: { pFill: '#D27633', rFill: '#E1993C' },
    },
  },
  {
    id: 'espresso-timber',
    name: 'Espresso & Timber',
    subtitle:
      'High-contrast editorial ink outer P with a walnut timber inner r. Sharp on paper & peat.',
    tokens: ['P: --foreground', 'r: --primary'],
    logoProps: {
      pFill: 'var(--foreground)',
      rFill: 'var(--primary)',
    },
    exportColors: {
      light: { pFill: '#1D1814', rFill: '#984B20' },
      dark: { pFill: '#F4EFEB', rFill: '#D27633' },
    },
  },
  {
    id: 'pine-ochre',
    name: 'Pine & Ochre',
    subtitle:
      'Deep canopy green outer P with a raw sienna inner r. Grounded, organic, and botanical.',
    tokens: ['P: --secondary', 'r: --tertiary'],
    logoProps: {
      pFill: 'var(--secondary)',
      rFill: 'var(--tertiary)',
    },
    exportColors: {
      light: { pFill: '#3B5B43', rFill: '#C98428' },
      dark: { pFill: '#38483B', rFill: '#E1993C' },
    },
  },
  {
    id: 'tri-tone-woodcraft',
    name: 'Tri-Tone Woodcraft',
    subtitle:
      'Splits all three paths: P arch in walnut, inner r in pine, and P lower bowl in ochre.',
    tokens: ['P arch: --primary', 'r: --secondary', 'P bowl: --tertiary'],
    logoProps: {
      pFill: 'var(--primary)',
      rFill: 'var(--secondary)',
      bowlFill: 'var(--tertiary)',
    },
    exportColors: {
      light: { pFill: '#984B20', rFill: '#3B5B43', bowlFill: '#C98428' },
      dark: { pFill: '#D27633', rFill: '#38483B', bowlFill: '#E1993C' },
    },
  },
  {
    id: 'monochrome-ink',
    name: 'Monochrome Ink',
    subtitle:
      'Pure single-tone reduction for watermarks, footers, stamps, and legal colophons.',
    tokens: ['P + r: --foreground'],
    logoProps: {
      pFill: 'var(--foreground)',
      rFill: 'var(--foreground)',
    },
    exportColors: {
      light: { pFill: '#1D1814', rFill: '#1D1814' },
      dark: { pFill: '#F4EFEB', rFill: '#F4EFEB' },
    },
  },
  {
    id: 'monochrome-timber',
    name: 'Layered Timber',
    subtitle:
      'Single-hue walnut mark using opacity separation so the inner r remains legible.',
    tokens: ['P: --primary', 'r: --primary / 72%'],
    logoProps: {
      pFill: 'var(--primary)',
      rFill: 'var(--primary)',
      rOpacity: 0.72,
    },
    exportColors: {
      light: { pFill: '#984B20', rFill: '#984B20', rOpacity: 0.72 },
      dark: { pFill: '#D27633', rFill: '#D27633', rOpacity: 0.72 },
    },
  },
  {
    id: 'woodcut-outline',
    name: 'Drafting Outline',
    subtitle:
      'Architectural hairline construction exposing the P and r curve geometry.',
    tokens: ['stroke P: --primary', 'stroke r: --secondary'],
    logoProps: {
      pFill: 'none',
      rFill: 'none',
      pStroke: 'var(--primary)',
      rStroke: 'var(--secondary)',
      strokeWidth: 16,
    },
    exportColors: {
      light: {
        pFill: 'none',
        rFill: 'none',
        pStroke: '#984B20',
        rStroke: '#3B5B43',
        strokeWidth: 16,
      },
      dark: {
        pFill: 'none',
        rFill: 'none',
        pStroke: '#D27633',
        rStroke: '#66A377',
        strokeWidth: 16,
      },
    },
  },
  {
    id: 'carved-gradient',
    name: 'Carved Depth',
    subtitle:
      'Walnut-to-ochre directional gradient on the outer P with an espresso inner r.',
    tokens: ['P: --primary -> --tertiary', 'r: --foreground'],
    logoProps: {
      gradientStops: {
        from: 'var(--primary)',
        to: 'var(--tertiary)',
      },
      rFill: 'var(--foreground)',
    },
    exportColors: {
      light: {
        pFill: '#984B20',
        rFill: '#1D1814',
        gradientStops: { from: '#984B20', to: '#C98428' },
      },
      dark: {
        pFill: '#D27633',
        rFill: '#F4EFEB',
        gradientStops: { from: '#D27633', to: '#E1993C' },
      },
    },
  },
] as const;

const PREVIEW_SIZES = [
  { id: 'sm', label: '36px', className: 'w-9' },
  { id: 'md', label: '56px', className: 'w-14' },
  { id: 'lg', label: '84px', className: 'w-[84px]' },
  { id: 'xl', label: '112px', className: 'w-28' },
] as const;

type PreviewSizeId = (typeof PREVIEW_SIZES)[number]['id'];

export function LogoVariationsShowcase() {
  const { isDark, toggleTheme } = useTheme(
    typeof document !== 'undefined' &&
      document.documentElement.classList.contains('dark')
      ? 'dark'
      : 'light'
  );
  const [sizeId, setSizeId] = useState<PreviewSizeId>('lg');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeSize =
    PREVIEW_SIZES.find((item) => item.id === sizeId) ?? PREVIEW_SIZES[2];

  const handleCopySvg = async (variation: LogoVariation) => {
    const options = isDark
      ? variation.exportColors.dark
      : variation.exportColors.light;
    const svgMarkup = buildLogoSvgMarkup(options);

    try {
      await navigator.clipboard.writeText(svgMarkup);
      setCopiedId(variation.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === variation.id ? null : current));
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <main className="bg-background text-foreground min-h-screen px-6 pt-28 pb-24 md:px-10">
      <div className="mx-auto max-w-5xl space-y-14">
        <header className="border-border flex flex-col justify-between gap-6 border-b pb-8 md:flex-row md:items-end">
          <div className="space-y-3">
            <span className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
              Brand Identity Lab
            </span>
            <h1 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
              Logo Monogram Variations
            </h1>
            <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed md:text-base">
              Explorations of the interlocking{' '}
              <span className="text-foreground font-semibold">P</span> (outer
              arch &amp; bowl) and{' '}
              <span className="text-foreground font-semibold">r</span> (inner
              letterform) across the Earth, Timber &amp; Botanical Woodcraft
              palette.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Preview logo scale"
              className="border-border bg-card inline-flex items-center rounded-xl border p-1 shadow-xs"
            >
              {PREVIEW_SIZES.map((size) => (
                <button
                  key={size.id}
                  type="button"
                  onClick={() => setSizeId(size.id)}
                  className={cn(
                    'rounded-lg px-2.5 py-1 font-mono text-xs transition-colors',
                    sizeId === size.id
                      ? 'bg-primary text-primary-foreground font-semibold'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {size.label}
                </button>
              ))}
            </div>

            <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
          </div>
        </header>

        <section aria-label="Color and treatment variations">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LOGO_VARIATIONS.map((variation) => {
              const isCopied = copiedId === variation.id;

              return (
                <article
                  key={variation.id}
                  className="border-border/80 bg-card text-card-foreground hover:border-primary/40 flex flex-col justify-between rounded-2xl border p-6 shadow-xs transition-colors duration-300"
                >
                  <div>
                    <div className="bg-muted/50 border-border/60 flex h-44 items-center justify-center rounded-xl border p-6">
                      <BrandLogo
                        {...variation.logoProps}
                        className={cn(
                          'transition-all duration-300',
                          activeSize.className
                        )}
                        aria-label={`${variation.name} logo variation`}
                      />
                    </div>

                    <div className="mt-5 flex items-start justify-between gap-3">
                      <h2 className="font-heading text-lg font-bold">
                        {variation.name}
                      </h2>
                      <button
                        type="button"
                        onClick={() => handleCopySvg(variation)}
                        className="border-border bg-background/80 text-muted-foreground hover:border-primary/40 hover:text-foreground inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors active:scale-[0.98]"
                        aria-label={`Copy ${variation.name} SVG`}
                      >
                        {isCopied ? (
                          <>
                            <Check
                              className="text-success size-3"
                              aria-hidden="true"
                            />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="size-3" aria-hidden="true" />
                            <span>SVG</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                      {variation.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {variation.tokens.map((token) => (
                      <span
                        key={token}
                        className="bg-accent text-accent-foreground border-border/70 rounded-full border px-2.5 py-0.5 font-mono text-[11px]"
                      >
                        {token}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="lockup-contexts-heading"
          className="border-border space-y-6 border-t pt-12"
        >
          <div>
            <h2
              id="lockup-contexts-heading"
              className="font-heading text-2xl font-bold tracking-tight"
            >
              Lockup &amp; Surface Contexts
            </h2>
            <p className="text-muted-foreground mt-1.5 text-sm">
              How the Timber &amp; Pine Pr monogram pairs with Merriweather
              wordmarks and compact app icon containers.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-border/80 bg-card flex flex-col justify-between gap-6 rounded-2xl border p-6 shadow-xs">
              <span className="text-muted-foreground font-mono text-xs uppercase">
                Navbar Horizontal Lockup
              </span>
              <div className="bg-background border-border/70 flex items-center justify-between rounded-xl border px-5 py-4">
                <div className="flex items-center gap-3">
                  <BrandLogo className="w-7" />
                  <span className="font-heading text-foreground text-lg font-bold tracking-tight">
                    Yoga Pratama
                  </span>
                </div>
                <span className="text-muted-foreground font-mono text-xs">
                  pratamayp.dev
                </span>
              </div>
            </div>

            <div className="border-border/80 bg-card flex flex-col justify-between gap-6 rounded-2xl border p-6 shadow-xs">
              <span className="text-muted-foreground font-mono text-xs uppercase">
                Favicon &amp; App Icon Badges
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <div
                  title="Birch Paper Card"
                  className="bg-background border-border flex size-14 items-center justify-center rounded-2xl border shadow-xs"
                >
                  <BrandLogo className="w-7 translate-x-[3%]" />
                </div>
                <div
                  title="Walnut Timber Badge"
                  className="bg-primary flex size-14 items-center justify-center rounded-2xl shadow-xs"
                >
                  <BrandLogo
                    pFill="var(--primary-foreground)"
                    rFill="var(--primary-foreground)"
                    rOpacity={0.78}
                    className="w-7 translate-x-[3%]"
                  />
                </div>
                <div
                  title="Pine Canopy Badge"
                  className="bg-secondary flex size-14 items-center justify-center rounded-2xl shadow-xs"
                >
                  <BrandLogo
                    pFill="var(--secondary-foreground)"
                    rFill="var(--tertiary)"
                    className="w-7 translate-x-[3%]"
                  />
                </div>
                <div
                  title="Inverted Ink Seal"
                  className="bg-foreground flex size-14 items-center justify-center rounded-2xl shadow-xs"
                >
                  <BrandLogo
                    pFill="var(--background)"
                    rFill="var(--primary)"
                    className="w-7 translate-x-[3%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
