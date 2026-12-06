# BME ERP - Pharmaceutical Manufacturing & Distribution ERP System

> **One-line summary:** Comprehensive ERP system for pharmaceutical manufacturing and distribution with full GMP compliance, Arabic RTL support, and modular monorepo architecture

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 14, React 18, TypeScript, Tailwind CSS, shadcn/ui |
| **Backend** | NestJS 10, TypeScript, Prisma ORM |
| **Database** | PostgreSQL 16 (UUID v7, Partitioning, RLS) |
| **Cache/Queue** | Redis 7 (Caching, Sessions, Bull Queues) |
| **Storage** | MinIO (S3-compatible) |
| **Monitoring** | Prometheus, Grafana, Loki |
| **Testing** | Jest, Playwright, Storybook |
| **CI/CD** | GitHub Actions, Docker, Kubernetes |
| **Package Manager** | pnpm 8.15+ (Turborepo) |

---

## 🏗️ Architecture

### Monorepo Structure (Turborepo)
```
bme-erp/
├── apps/
│   ├── web/                 # Next.js 14 Frontend
│   └── api/                 # NestJS 10 Backend
├── packages/
│   ├── ui/                  # Shared React Components (Design System)
│   ├── types/               # Shared TypeScript Types (API Contracts)
│   ├── config/              # Shared Configuration (Constants, Validation)
│   ├── eslint-config/       # Shared ESLint Configuration
│   └── scripts/             # Shared Build/Dev Scripts
├── docs/                    # Documentation
├── docker/                  # Docker Configurations
├── turbo.json               # Turborepo Config
├── pnpm-workspace.yaml      # pnpm Workspace Config
└── package.json             # Root Package
```

---

## 📚 Documentation

- [Architecture](./docs/architecture/ARCHITECTURE.md)
- [Database Schema](./docs/database/README.md)
- [API Guidelines](./docs/api/REST_API_GUIDELINES.md)
- [Design System](./docs/designs/stitch-prompts/DESIGN_SYSTEM_MASTER.md)
- [Coding Standards](./docs/guides/CODING_STANDARDS.md)
- [Deployment Guide](./docs/deployment/LOCAL_SETUP.md)
- [All Phases Documentation](./docs/phases/)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20.10+
- pnpm 8.15+ (`corepack enable && corepack prepare pnpm@8.15.0 --activate`)
- Docker Desktop 4.25+
- Git 2.40+
- VS Code (recommended)

### Installation
```bash
# Clone repository
git clone https://github.com/your-org/bme-erp.git
cd bme-erp

# Install dependencies
pnpm install

# Start infrastructure (PostgreSQL, Redis, MinIO, Mailhog, Monitoring)
pnpm docker:up

# Setup database
pnpm db:generate
pnpm db:migrate
pnpm db:seed

# Start development servers
# Terminal 1: Backend (NestJS)
pnpm --filter=api start:dev
# Runs on http://localhost:4000
# Swagger docs: http://localhost:4000/docs

# Terminal 2: Frontend (Next.js)
pnpm --filter=web dev
# Runs on http://localhost:3000
```

### Verify Installation
| Check | URL | Expected |
|-------|-----|----------|
| Frontend | http://localhost:3000 | BME ERP landing page |
| Backend API | http://localhost:4000/api/v1/health | `{ "status": "ok" }` |
| Swagger Docs | http://localhost:4000/docs | Interactive API docs |
| Prisma Studio | http://localhost:5555 | Database browser |
| Storybook | http://localhost:6006 | Component library |

---

## 📦 Package Commands

```bash
# Development
pnpm dev                 # Start all dev servers
pnpm --filter=web dev    # Frontend only
pnpm --filter=api start:dev  # Backend only

# Building
pnpm build               # Build all packages
pnpm build:web           # Build frontend
pnpm build:api           # Build backend

# Code Quality
pnpm lint                # Check all
pnpm lint:fix            # Auto-fix
pnpm type-check          # TypeScript check
pnpm format              # Prettier format

# Testing
pnpm test                # Unit tests
pnpm test:coverage       # With coverage
pnpm test:e2e            # E2E tests

# Database
pnpm db:generate         # Generate Prisma client
pnpm db:migrate          # Run migrations
pnpm db:seed             # Seed initial data
pnpm db:studio           # Open Prisma Studio

# Docker
pnpm docker:up           # Start services
pnpm docker:down         # Stop services
pnpm docker:down -v      # Stop + remove volumes

# Storybook
pnpm storybook           # Start Storybook
```

---

## 🏗️ Project Phases (260 Tasks Across 14 Phases)

| Phase | Focus | Tasks | Status |
|-------|-------|-------|--------|
| **00** | Foundation | 5 | 🔄 In Progress |
| **01** | Design System | 5 | ⏳ Pending |
| **02** | Auth & RBAC | 10 | ⏳ Pending |
| **03** | Multi-Branch | 19 | ⏳ Pending |
| **04** | Clients | 21 | ⏳ Pending |
| **05** | Products | 20 | ⏳ Pending |
| **06** | Batches/Expiry | 20 | ⏳ Pending |
| **07** | Inventory | 20 | ⏳ Pending |
| **08** | Purchases | 20 | ⏳ Pending |
| **08** | Sales | 20 | ⏳ Pending |
| **10** | Manufacturing | 20 | ⏳ Pending |
| **11** | Quality | 20 | ⏳ Pending |
| **12** | Accounting | 20 | ⏳ Pending |
| **13** | Reporting/BI | 20 | ⏳ Pending |
| **14** | Deployment | 20 | ⏳ Pending |

**Total: 260 tasks across 14 phases**

---

## 🌍 Key Features

- **Multi-language**: Arabic (RTL, primary) + English (LTR)
- **Compliance**: Full GMP + 21 CFR Part 11 + Egyptian ETA e-invoicing
- **Multi-branch**: Hierarchical branches, departments, warehouses
- **GMP Compliance**: Batch records, traceability, QC, CAPA, audit trails
- **Pharma-specific**: Lot tracking, FEFO, expiry management, COA, stability studies
- **Egyptian Localization**: Arabic RTL, Egyptian tax (14% VAT), payroll, governorates

---

## 📄 License

Proprietary - BME Pharma Internal Use Only

---

*Last Updated: 2026-12-06 | Version: 1.0*