# Agent Instructions

This is a Turborepo boilerplate with Django backend, Next.js App Router web/PWA client, and Expo/React Native mobile client using feature-based architecture.

## Key references

- Architecture overview: [Feature-Base-Architecture.txt](./Feature-Base-Architecture.txt)
- Lint, import order, and boundaries: [eslint.config.mjs](./eslint.config.mjs)
- VS Code ESLint flat-config settings: [.vscode/settings.json](./.vscode/settings.json)

## Architecture rules

- Treat `apps/web/app/` route files as the Next.js routing layer. Route pages should compose/import feature public APIs only; keep business logic out of route files.
- Put web feature-specific code under `apps/web/features/<feature>/` with `components/`, `hooks/`, `services/`, and a public `index.ts`/`index.tsx` barrel.
- Put reusable web code under `apps/web/shared/` (`api`, `components`, `constants`, `hooks`, `utils`). Shared code must not import from `apps/web/app/` or `apps/web/features/`.
- Put mobile screens under `apps/mobile/app/`, mobile feature-specific code under `apps/mobile/features/<feature>/`, and reusable mobile utilities under `apps/mobile/shared/`.
- Do not import another feature’s internals directly. Cross-feature use must go through that feature’s `index.ts` public API, or be composed at the routing layer.

## Import and lint conventions

- Keep imports sorted according to `simple-import-sort` in `eslint.config.mjs`: React/Next, selected third-party libraries, other packages, `@/app`, `@/features`, `@/shared`, relatives, then styles.
- Follow TypeScript naming rules from ESLint: variables `camelCase`/`PascalCase`/`UPPER_CASE`, functions `camelCase`/`PascalCase`, and types/interfaces `PascalCase`.
- Avoid `any` unless necessary, prefix intentionally unused variables with `_`, and use `console.warn`/`console.error` instead of `console.log`.
- Keep React components self-closing when empty, avoid array indexes as keys, and keep SonarJS cognitive complexity under 15.
- Tailwind class order and conflicting class rules are enforced.

## Development notes

- This scaffold has no `package.json`, `tsconfig.json`, or `next.config.*` yet. If asked to make it runnable, scaffold those before relying on npm scripts.
- Use `apps/web/app/global.css` as the current global stylesheet path; if adding a standard Next.js `globals.css`, update imports and docs consistently.
- Prefer adding small public exports in feature barrels over deep imports from feature subfolders.
