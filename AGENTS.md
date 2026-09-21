# Agent Guidelines & Project Instructions

## Project Overview

This project is a high-performance modern developer portfolio web application built with **React 19**, **Vite**, **TypeScript**, **Tailwind CSS v4** (`@tailwindcss/vite`), and an **OKLCH Earth, Timber & Botanical Woodcraft** design system.

---

## Core Execution Rules

### 1. Build Restrictions

- **DO NOT run build commands** (e.g., `pnpm build`, `npm run build`, `vite build`).
- All build processes will be performed **manually by the user**.
- For verification and code quality checks, use non-build commands such as:
  - `pnpm lint` or `pnpm check`
  - `pnpm format` / `pnpm format:fix`

### 2. Package Manager

- Use `pnpm` exclusively for managing dependencies and running scripts.

---

## Skills Mapping

The following specialized skills are available in `.agents/skills/`. Refer to and apply these skills according to their trigger conditions:

| Skill                                  | Purpose & Scope                                                                                                                               | Trigger / When to Use                                                                                                    |
| :------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------- |
| **`vercel-react-best-practices`**      | React 19 performance patterns, re-render optimization, waterfall reduction, and bundle size control.                                          | When writing React components, hooks, handling component state, or diagnosing performance bottlenecks.                   |
| **`design-taste-frontend`**            | Anti-slop frontend design rules, non-generic layouts, and high-quality portfolio UI craftsmanship.                                            | When designing pages, bento grids, hero sections, interactive showcases, and visual narratives.                          |
| **`high-end-visual-design`**           | Premium agency-grade aesthetics, typography rhythm, card structures, tactile organic restraint, and elevation depth.                          | When styling UI components, adjusting visual hierarchy, spacing, micro-interactions, and color balance.                  |
| **`shadcn`**                           | Adding, configuring, and styling shadcn/ui components and design tokens.                                                                      | When adding new UI components (`pnpm dlx shadcn@latest add ...`), customizing themes, or building complex UI primitives. |
| **`supabase`**                         | Supabase client setup (`@supabase/ssr`, `@supabase/supabase-js`), Auth, Edge Functions, Realtime, Storage, RLS policies, and SDK integration. | When interacting with Supabase APIs, handling authentication/sessions, or troubleshooting backend errors.                |
| **`supabase-postgres-best-practices`** | PostgreSQL database design, migrations, indexing strategies, RLS security policies, and query performance.                                    | When creating or altering database schemas, writing SQL queries, migrations, or diagnosing slow DB operations.           |
| **`caveman`**                          | Ultra-compressed communication mode to minimize token usage while retaining technical precision.                                              | When explicitly requested by the user or when ultra-efficient token communication is desired.                            |
| **`caveman-commit`**                   | Concise conventional commit message generation.                                                                                               | When drafting Git commit messages or staging repository changes.                                                         |

---

## General Development Guidelines

- **Tailwind CSS v4 & Styling:**
  - Tailwind v4 uses CSS-first configuration via `@theme` in [`src/index.css`](./src/index.css). Do not create `tailwind.config.js` or `postcss.config.js`.
  - All color tokens are defined using the modern **OKLCH** color space (see [`docs/theme.md`](./docs/theme.md)).
  - Dark mode uses selector-based `@custom-variant dark (&:where(.dark, .dark *));` toggled on `document.documentElement` (`<html class="dark">`).
- **Typography Stack:**
  - **Headings (`font-heading` / `font-serif`):** `Merriweather` (300, 400, 700, 900)
  - **Body & UI Controls (`font-sans`):** `Cabin` (400, 500, 600, 700)
  - **Code & Tech Tokens (`font-mono`):** `Geist Mono` (400, 600)
- **Component & Code Architecture:**
  - Keep components modular, focused, and strongly typed.
  - Separate pure UI presentation from data fetching or side effects.
  - Follow code quality and formatting guidelines documented in [`docs/code-quality.md`](./docs/code-quality.md).
- **Import Conventions & Barrel Exports:**
  - **Sorting Order:** Framework (`react`, `react-dom`) -> Third-party packages -> Internal aliases (`@/...`) -> Relative paths (`./`) -> Styles/assets (1 blank line between groups).
  - **Enforce Barrel Imports:** Prioritize barrel imports (`@/components/atoms`, `@/components/molecules`, `@/components/organisms`, `@/components/templates`, `@/components/features/*`, `@/hooks`, `@/lib`, `@/types`).
  - **Maintain Barrel Files:** When creating or modifying components, hooks, or utils (except shadcn UI), **always export them in the corresponding `index.ts` barrel file**.
  - **Feature vs Shared Components:** Domain-specific or section-specific components belong in `components/features/<feature-name>/` and exported via `components/features/<feature-name>/index.ts`. Generic reusable components stay in `components/{atoms,molecules,organisms,templates}`.
  - **shadcn/ui Exception:** Components in `@/components/ui/*` DO NOT use barrel exports; always direct import (e.g., `import { Button } from '@/components/ui/button'`).
  - **Pathing & Types:** Always use `@/` alias (never deep relative paths like `../../..`). Use `import type` for TypeScript types/interfaces. Keep zero unused imports.
