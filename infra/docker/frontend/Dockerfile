FROM node:22-alpine AS base

ENV NEXT_TELEMETRY_DISABLED=1

RUN corepack enable
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY apps apps
RUN pnpm install --frozen-lockfile

FROM base AS dev
WORKDIR /app
EXPOSE 3000
CMD ["pnpm", "--filter", "@turbo-boilerplate/web", "dev"]

FROM base AS production
WORKDIR /app
RUN pnpm --filter @turbo-boilerplate/web build
EXPOSE 3000
CMD ["pnpm", "--filter", "@turbo-boilerplate/web", "start"]