# Code Quality & Formatting Standard (ESLint, Prettier, Husky, lint-staged)

Standardized code formatting, linting, and automated git hooks template for React (Vite) and Next.js projects using `pnpm` and `Tailwind CSS`.

---

## 1. Package Dependencies

### Option A: React + Vite (TypeScript)

```bash
pnpm add -D eslint prettier prettier-plugin-tailwindcss eslint-config-prettier husky lint-staged globals @eslint/js typescript-eslint eslint-plugin-react-hooks eslint-plugin-react-refresh
```

### Option B: Next.js (TypeScript)

```bash
pnpm add -D eslint prettier prettier-plugin-tailwindcss eslint-config-prettier eslint-config-next husky lint-staged
```

---

## 2. Configuration Files

### `.prettierrc`

```json
{
  "semi": true,
  "singleQuote": true,
  "jsxSingleQuote": false,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 80,
  "plugins": ["prettier-plugin-tailwindcss"],
  "tailwindFunctions": ["clsx", "cn", "cva"]
}
```

### `.prettierignore`

```text
dist
.next
out
node_modules
.agents
.pnpm-store
```

---

### `eslint.config.js` / `eslint.config.mjs`

#### For React + Vite (`eslint.config.js`):

```js
import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import prettierConfig from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['dist/**', 'node_modules/**', '.agents/**']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      prettierConfig,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
]);
```

#### For Next.js (`eslint.config.mjs`):

```js
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettierConfig from 'eslint-config-prettier';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettierConfig,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    'node_modules/**',
    '.agents/**',
  ]),
]);

export default eslintConfig;
```

---

## 3. `package.json` Configuration

Add the following `scripts` and `lint-staged` configuration:

```json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "format": "prettier --check \"**/*.{ts,tsx,md,json,css,html}\"",
    "format:fix": "prettier --write \"**/*.{ts,tsx,md,json,css,html}\"",
    "check": "pnpm format && pnpm lint",
    "prepare": "husky"
  },
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.{json,md,css,html}": ["prettier --write"]
  }
}
```

---

## 4. Husky Git Hook Setup

1. Initialize husky:

   ```bash
   pnpm exec husky init
   ```

2. Create or update `.husky/pre-commit`:

   ```sh
   pnpm lint-staged
   ```

3. Make the hook executable (Unix/macOS):
   ```bash
   chmod +x .husky/pre-commit
   ```

---

## 5. Workflow Verification

Run these commands to verify the setup:

```bash
# Check formatting and linting
pnpm check

# Auto-fix formatting and lint issues
pnpm format:fix
pnpm lint:fix

# Test git pre-commit hook automatically on commit
git add .
git commit -m "chore: setup code quality standard"
```
