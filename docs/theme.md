# Project Style Guide & Theme Documentation

> **Theme Name:** Earth, Timber & Botanical Woodcraft Design System  
> **Aesthetic Archetype:** Organic Systems Architecture / Software Craftsmanship (Nature • Tanah • Wood)  
> **Color Space:** OKLCH (Perceptually Uniform Gamut)  
> **Framework Compatibility:** React 19 + Vite 8 + Tailwind CSS v4 + Motion + shadcn/ui

---

## 1. Design Philosophy & Aesthetic Direction

This design system is tailored for a **Software Developer Portfolio** who views software development as a disciplined craft. It departs from standard sterile tech minimalism by embracing an organic, tactile **"Nature, Soil & Wood" (Earth & Timber)** aesthetic.

### Core Principles

1. **Digital Craftsmanship & Organic Systems:** Software architecture viewed as organic growth and resilient carpentry. Warm walnut timber, deep pine canopy, and golden ochre clay reflect stability, grounded logic, and natural balance.
2. **Warm Birch Paper Canvas:** The light mode background evokes warm unbleached parchment/birch paper (`oklch(0.978 0.012 80)`), while dark mode represents deep peat earth and charred walnut bark (`oklch(0.16 0.012 65)`).
3. **Editorial Typography Harmony:** Pairing literary serifs (**Merriweather**) for bold project narratives with humanistic sans (**Cabin**) for clean interface typography, and **Geist Mono** for developer code tokens.
4. **Tactile Organic Restraint:** No aggressive neon gradients or icy cold blue-grays. Depth is conveyed through earthy contrast, subtle borders, and smooth OKLCH color transitions.

---

## 2. Color System & OKLCH Tokens

All core theme variables are defined in [`src/index.css`](../src/index.css) using the modern **OKLCH** color space.

### 2.1 Base Colors

| Token                  | CSS Variable           | Light Mode (OKLCH / Approx Hex)     | Dark Mode (OKLCH / Approx Hex)     | Description & Usage                                                   |
| :--------------------- | :--------------------- | :---------------------------------- | :--------------------------------- | :-------------------------------------------------------------------- |
| **Background**         | `--background`         | `oklch(0.978 0.012 80)` (`#FAF6EE`) | `oklch(0.16 0.012 65)` (`#1C1A17`) | Main canvas; unbleached birch paper (light) / deep peat earth (dark). |
| **Foreground**         | `--foreground`         | `oklch(0.20 0.02 55)` (`#1D1814`)   | `oklch(0.95 0.01 80)` (`#F4EFEB`)  | Primary readable text with deep espresso bark depth.                  |
| **Card**               | `--card`               | `oklch(0.995 0.005 85)` (`#FCFAF7`) | `oklch(0.20 0.015 65)` (`#24211D`) | Card & bento module background surfaces.                              |
| **Card Foreground**    | `--card-foreground`    | `oklch(0.20 0.02 55)`               | `oklch(0.95 0.01 80)`              | Text inside card containers.                                          |
| **Popover**            | `--popover`            | `oklch(0.995 0.005 85)`             | `oklch(0.22 0.015 65)`             | Menus, tooltips, dialogs.                                             |
| **Popover Foreground** | `--popover-foreground` | `oklch(0.20 0.02 55)`               | `oklch(0.95 0.01 80)`              | Text inside popover elements.                                         |

---

### 2.2 Brand & Accent Colors

| Token                       | CSS Variable             | Light Mode                         | Dark Mode                          | Description & Usage                                                        |
| :-------------------------- | :----------------------- | :--------------------------------- | :--------------------------------- | :------------------------------------------------------------------------- |
| **Primary (Walnut Timber)** | `--primary`              | `oklch(0.50 0.13 50)` (`#984B20`)  | `oklch(0.62 0.15 55)` (`#D27633`)  | Warm roasted wood tone for key CTAs, primary buttons, and hero highlights. |
| **Primary Hover**           | `--primary-hover`        | `oklch(0.43 0.14 50)` (`#823D17`)  | `oklch(0.55 0.15 55)` (`#B86326`)  | Interactive hover state for primary elements.                              |
| **Primary Foreground**      | `--primary-foreground`   | `oklch(0.99 0 0)` (`#FCFCFC`)      | `oklch(0.12 0.01 60)` (`#141210`)  | High-contrast text on primary buttons.                                     |
| **Secondary (Pine Moss)**   | `--secondary`            | `oklch(0.42 0.08 145)` (`#3B5B43`) | `oklch(0.38 0.06 145)` (`#38483B`) | Deep botanical pine green for categories, tags, and organic balance.       |
| **Secondary Hover**         | `--secondary-hover`      | `oklch(0.36 0.09 145)`             | `oklch(0.44 0.07 145)`             | Hover state for secondary elements.                                        |
| **Secondary Foreground**    | `--secondary-foreground` | `oklch(0.99 0 0)`                  | `oklch(0.99 0 0)`                  | Text on secondary elements.                                                |
| **Tertiary (Ochre Clay)**   | `--tertiary`             | `oklch(0.68 0.14 78)` (`#C98428`)  | `oklch(0.74 0.14 78)` (`#E1993C`)  | Sunlit golden loam / raw sienna for badges and metric accents.             |
| **Tertiary Hover**          | `--tertiary-hover`       | `oklch(0.61 0.14 78)`              | `oklch(0.68 0.14 78)`              | Hover state for tertiary elements.                                         |
| **Tertiary Foreground**     | `--tertiary-foreground`  | `oklch(0.18 0.03 60)`              | `oklch(0.14 0.01 60)`              | Text on tertiary fills.                                                    |
| **Accent (Birch Shaving)**  | `--accent`               | `oklch(0.94 0.025 75)` (`#F3ECE0`) | `oklch(0.25 0.02 60)` (`#2B2621`)  | Soft wood oat surface fills and subtle hover states.                       |
| **Accent Hover**            | `--accent-hover`         | `oklch(0.89 0.03 75)`              | `oklch(0.30 0.025 60)`             | Hover state for accent surfaces.                                           |
| **Accent Foreground**       | `--accent-foreground`    | `oklch(0.20 0.02 55)`              | `oklch(0.96 0.01 80)`              | Text on accent surfaces.                                                   |

---

### 2.3 Status & Utility Tokens

| Token                | CSS Variable         | Light Mode                         | Dark Mode              | Usage                                                           |
| :------------------- | :------------------- | :--------------------------------- | :--------------------- | :-------------------------------------------------------------- |
| **Muted**            | `--muted`            | `oklch(0.93 0.015 80)`             | `oklch(0.22 0.012 65)` | Subdued container fills, code blocks, chip backgrounds.         |
| **Muted Foreground** | `--muted-foreground` | `oklch(0.48 0.025 60)`             | `oklch(0.68 0.018 70)` | Secondary descriptions, timestamps, metadata labels.            |
| **Border**           | `--border`           | `oklch(0.88 0.015 75)`             | `oklch(1 0 0 / 10%)`   | Subtle organic card borders, dividers, table borders.           |
| **Input**            | `--input`            | `oklch(0.88 0.015 75)`             | `oklch(1 0 0 / 12%)`   | Form field borders and toggle outlines.                         |
| **Ring**             | `--ring`             | `oklch(0.50 0.13 50)`              | `oklch(0.62 0.15 55)`  | Focus outlines (`outline-ring`) and keyboard navigation states. |
| **Success**          | `--success`          | `oklch(0.52 0.14 145)` (`#2F8C51`) | `oklch(0.66 0.15 145)` | Active status dots, green indicators, deployed tags.            |
| **Warning**          | `--warning`          | `oklch(0.72 0.15 75)` (`#D18D20`)  | `oklch(0.76 0.15 75)`  | Amber wood resin, in-progress tags.                             |
| **Destructive**      | `--destructive`      | `oklch(0.50 0.18 28)` (`#B9352A`)  | `oklch(0.62 0.18 28)`  | Red clay / brick error states, alert highlights.                |

---

### 2.4 Border Radius Scale

Defined as relative multipliers of base `--radius: 0.625rem` (10px):

```css
--radius-sm: calc(var(--radius) * 0.6); /* ~6px  - small tags, badges */
--radius-md: calc(var(--radius) * 0.8); /* ~8px  - inputs, buttons */
--radius-lg: var(--radius); /* ~10px - standard cards */
--radius-xl: calc(var(--radius) * 1.4); /* ~14px - feature cards, modals */
--radius-2xl: calc(var(--radius) * 1.8); /* ~18px - bento grid modules */
--radius-3xl: calc(var(--radius) * 2.2); /* ~22px - outer containers */
```

---

## 3. Typography Stack

Loaded via `@fontsource/*` in [`src/main.tsx`](../src/main.tsx) and styled in [`src/index.css`](../src/index.css):

- **Headings (`font-heading` / `font-serif`): `Merriweather`** (300, 400, 700, 900)
- **Body & UI Controls (`font-sans`): `Cabin`** (400, 500, 600, 700)
- **Code & Tech Tags (`font-mono`): `Geist Mono`** (400, 600)

---

## 4. Component Micro-Patterns

- **Primary Woodcraft Button:** `bg-primary text-primary-foreground hover:bg-primary-hover shadow-xs active:scale-[0.98] transition-all`
- **Pine Canopy Tag:** `bg-secondary/15 text-secondary dark:text-emerald-400 border border-secondary/25 font-mono text-xs px-2.5 py-0.5 rounded-full`
- **Ochre Clay Badge:** `bg-tertiary/15 text-tertiary dark:text-amber-300 border border-tertiary/25 font-mono text-xs px-2.5 py-0.5 rounded-full`
- **Timber Bento Surface:** `bg-card text-card-foreground border border-border/80 rounded-2xl p-6 shadow-xs hover:border-primary/40 transition-colors duration-300`
