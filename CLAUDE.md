# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with this repository.

## Current repository state

This is a Turborepo boilerplate with:

- `backend/` — Django REST API, Django Unfold admin, Celery, PostgreSQL/Redis/MinIO integrations.
- `apps/web/` — Next.js App Router web/PWA client.
- `apps/mobile/` — Expo/React Native mobile client.
- `infra/` — Dockerfiles, Nginx config, and bootstrap scripts.
- `docs/` — planning and usage documentation.

The old root-level `app/` scaffold has been removed. Web routes live in `apps/web/app/`; mobile screens live in `apps/mobile/app/`.

## Commands

Root commands:

- `pnpm install` — install workspace dependencies.
- `pnpm dev` — run Turbo development tasks.
- `pnpm dev:web` — run Next.js web app.
- `pnpm dev:mobile` — run Expo dev server.
- `pnpm dev:mobile:ios` — launch Expo iOS target.
- `pnpm dev:mobile:android` — launch Expo Android target.
- `pnpm dev:mobile:web` — launch Expo web target.
- `pnpm test:backend` — run backend pytest with local SQLite/S3-off settings.
- `pnpm docker:dev` — start full Docker Compose development stack.
- `pnpm docker:test` — run backend test compose overlay.
- `pnpm build` — run Turbo build tasks.
- `pnpm lint` — run Turbo lint tasks.
- `pnpm test` — run Turbo test tasks.
- `pnpm generate:api` — generate frontend OpenAPI types.

Backend quick validation:

```text
cd backend
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python manage.py check
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python manage.py makemigrations --check --dry-run
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python -m pytest
```

Frontend quick validation:

```text
pnpm --filter @turbo-boilerplate/web lint
pnpm --filter @turbo-boilerplate/web test
pnpm --filter @turbo-boilerplate/web build
```

## Architecture

### Web

- `apps/web/app/` is the Next.js routing layer. Route files should stay thin and delegate UI/business logic to feature modules.
- `apps/web/features/<feature>/` owns web feature components, hooks, services, schemas, types, and public exports.
- `apps/web/shared/` stores reusable web API clients, UI components, constants, hooks, providers, and utilities.
- Cross-feature imports should go through a feature's public `index.ts` barrel instead of importing internals directly.

### Mobile

- `apps/mobile/app/` is the Expo Router screen layer.
- `apps/mobile/features/<feature>/` owns mobile feature logic.
- `apps/mobile/shared/` stores reusable mobile API clients, token storage, components, and utilities.
- Mobile uses `EXPO_PUBLIC_API_URL` to reach the same Django API used by web.

### Backend

- `backend/apps/<domain>/` contains isolated Django domain apps.
- `backend/config/settings/` contains environment-specific settings.
- `backend/config/urls.py` composes URL routing only.
- Use Django REST Framework serializers/views for API behavior and keep business logic testable.

## Linting and code organization rules

`eslint.config.mjs` uses Next.js core web vitals + TypeScript config and project-specific constraints:

- `simple-import-sort` controls import/export ordering.
- `eslint-plugin-boundaries` enforces web layering.
- Unused imports are errors via `eslint-plugin-unused-imports`; unused variables are warnings unless prefixed with `_`.
- Tailwind class ordering and contradictory Tailwind classes are lint errors.
- SonarJS cognitive complexity is capped at 15.
- `console` is warned except for `console.warn` and `console.error`; `debugger` is an error.
- React array index keys are disallowed.
- TypeScript naming conventions require camelCase/PascalCase/UPPER_CASE variables, camelCase/PascalCase functions, and PascalCase types.

## Documentation

- Main setup: `README.md`.
- Complete usage guide: `docs/usage.md`.
- Planning/roadmap: `docs/turbo-boilerplate-planning.md`.
- Agent-specific rules: `AGENTS.md`.
