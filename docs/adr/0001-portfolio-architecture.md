# ADR 0001: Personal Portfolio Code & Project Structure

## Status

Accepted

## Context

The repository started as a minimal Vite + React 19 + TypeScript + Tailwind CSS v4 showcase with two scroll-animation experiments placed inside `src/components/ui/`. We need a clean, scalable structure that supports a single-page scrolling personal portfolio, keeps reference experiments accessible, and prepares for future Supabase integration while adhering to `AGENTS.md`.

## Decisions

1. **Single-Page Portfolio + `/lab/*` Reference Routes:**
   - `/` renders a single-page scrolling portfolio with hash-anchor sections (`#hero`, `#about`, `#experience`, `#projects`, `#contact`).
   - Existing animation demos (`italic-sweep`, `inversion-circle`) live under `/lab/*` as lazy-loaded reference pages so they do not bloat the main portfolio bundle.

2. **Atomic Design + Feature Modules (`AGENTS.md`):**
   - Generic reusable UI primitives are organized into `src/components/{atoms,molecules,organisms,templates}` with `index.ts` barrel exports.
   - Domain-specific modules live in `src/components/features/<feature-name>/` with `index.ts` barrel exports (`features/lab`, `features/portfolio`).
   - `src/components/ui/` is reserved strictly for direct-imported `shadcn/ui` primitives (no barrel exports).

3. **Data & Backend Boundary:**
   - Static typed configuration lives in `src/data/` and shared domain contracts in `src/types/`.
   - `src/services/` provides a repository abstraction so Supabase (`@supabase/supabase-js`) can replace static data sources later without coupling UI components to data fetching.

## Consequences

- Clear separation between presentation, layout templates, feature modules, and data access.
- Adding new portfolio sections or migrating to Supabase requires minimal changes to existing components.
