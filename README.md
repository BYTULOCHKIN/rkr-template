# RKR React Starter

A React 19 SPA starter with React Compiler, TypeScript 6, Vite 8, TanStack Router and Query, Base UI, CSS Modules, Ky and Zod.

## Start locally

Use Node 24 and npm 11 or newer. Run these commands from a fresh checkout.

```sh
npm ci
npm run dev
```

Open http://localhost:9777. The playground works without a backend. Press Ctrl+K or ⌘K to search the examples, use arrows and Enter to move to a section, or Escape to dismiss. React Hookz closes results on outside clicks. Motion respects reduced motion.

## Generate a new project

Run `npm run init` for guided setup, or run this example in the template root.

```sh
npm run init -- my-app --title "My App" --api /api/ --demo --auth --pages
cd ../my-app
git init
npm ci
npm run dev
```

The command creates a sibling directory and refuses existing destinations. Use a lowercase slug. Omit the three flags for a clean page without examples, session code or the deployment workflow. The three interaction libraries remain available in both variants. Auth supplies a client factory that you integrate with your backend. Pages requires separate activation.

## Configuration

Copy `.env.example` to `.env.local` for overrides. Public settings include `VITE_APP_NAME`, `VITE_API_URL` (HTTP(S) or a root-relative API base) and `VITE_BASE` (hosting path such as `/my-app/`). Keep secrets out of Vite settings. Invalid API settings fail the build.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev:host` | Deliberately expose Vite on a trusted network |
| `npm run dev:scan` | Start local development with React Scan |
| `npm run tsc` | Check application and tooling types |
| `npm run lint` | Check ESLint, Stylelint and Prettier |
| `npm run fix:prettier` | Format source and configuration |
| `npm test` | Run Vitest and generator tests |
| `npm run coverage` | Measure Vitest coverage |
| `npm run unused` | Check unused files and dependencies |
| `npm run build` | Create a static site in dist |
| `npm run size` | Check gzip budgets after building |
| `npm run analyze` | Build and write tmp/bundle.html |
| `npm run preview` | Serve the build on port 9111 |

Install the Playwright browsers once with `npx playwright install chromium firefox webkit --only-shell`. Run `npm run build` and then `npm run e2e`. Use the same VITE_BASE for both steps.

The playground includes a theme selector, a Base UI combobox, keyboard-operable buttons, an email form and a modal dialog. Read [the accessibility guide](docs/accessibility.md) for component usage and screen reader checks.

See [the integration guide](docs/integration.md) and [contributor guidelines](AGENTS.md).
