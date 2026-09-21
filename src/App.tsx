import { useEffect, useState } from 'react';

export default function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col items-center justify-center p-6 font-sans transition-colors duration-300 md:p-12">
      <div className="w-full max-w-3xl space-y-8">
        {/* Header */}
        <div className="border-border flex items-center justify-between border-b pb-6">
          <div>
            <span className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
              Design System Showcase
            </span>
            <h1 className="font-heading text-foreground mt-1 text-3xl font-bold md:text-4xl">
              Earth, Timber &amp; Botanical Woodcraft
            </h1>
          </div>
          <button
            onClick={() => setIsDark((prev) => !prev)}
            type="button"
            className="border-border bg-card text-card-foreground hover:border-primary/50 cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium shadow-xs transition"
          >
            {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </div>

        {/* Bento Card */}
        <div className="bg-card text-card-foreground border-border/80 hover:border-primary/40 space-y-6 rounded-2xl border p-6 shadow-xs transition-colors duration-300 md:p-8">
          <div>
            <h2 className="font-heading text-2xl font-bold">
              Organic Systems Architecture
            </h2>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed md:text-base">
              Pairing literary serifs (
              <span className="font-heading text-foreground font-semibold">
                Merriweather
              </span>
              ) for bold project narratives with humanistic sans (
              <span className="text-foreground font-sans font-semibold">
                Cabin
              </span>
              ) for clean interface typography, and{' '}
              <span className="text-primary font-mono font-semibold">
                Geist Mono
              </span>{' '}
              for developer code tokens.
            </p>
          </div>

          {/* Badges / Micro-patterns */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="bg-secondary/15 text-secondary border-secondary/25 rounded-full border px-2.5 py-1 font-mono text-xs dark:text-emerald-400">
              Pine Moss Tag
            </span>
            <span className="bg-tertiary/15 text-tertiary border-tertiary/25 rounded-full border px-2.5 py-1 font-mono text-xs dark:text-amber-300">
              Ochre Clay Badge
            </span>
            <span className="bg-accent text-accent-foreground border-border rounded-full border px-2.5 py-1 font-mono text-xs">
              Birch Shaving Accent
            </span>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              className="bg-primary text-primary-foreground hover:bg-primary-hover cursor-pointer rounded-lg px-5 py-2.5 text-sm font-medium shadow-xs transition-all active:scale-[0.98]"
            >
              Primary Woodcraft Button
            </button>
            <button
              type="button"
              className="bg-muted text-foreground hover:bg-accent border-border cursor-pointer rounded-lg border px-5 py-2.5 text-sm font-medium transition"
            >
              Secondary Action
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
