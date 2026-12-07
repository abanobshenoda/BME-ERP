This directory contains the BME ERP Turborepo monorepo.

## Workspace

- `apps/web` - Next.js web application
- `apps/api` - NestJS API application
- `packages/ui` - shared UI components
- `packages/types` - shared TypeScript types
- `packages/config` - shared configuration
- `packages/eslint-config` - shared ESLint configuration
- `packages/scripts` - shared build and development scripts

## Commands

```bash
pnpm install
pnpm dev
pnpm build
pnpm lint
pnpm type-check
pnpm test
pnpm graph
pnpm docker:up
```

`pnpm docker:up` starts PostgreSQL, Redis, MinIO, MailHog, Prometheus, Grafana, and Loki. Copy `.env.example` to `.env` to override the local development defaults. Services bind to localhost; use `pnpm docker:ps` to inspect health and `pnpm docker:down` to stop them while retaining persisted data. MinIO is built from its tagged upstream source because upstream now distributes the community edition as source; its first build takes longer than subsequent starts.