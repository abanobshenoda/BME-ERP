# Task P00-T04: Initialize Prisma Schema
Phase: phase-00-foundation | Sub-phase: sub-04-packages-ui-db-config-utils | Status: [x] complete
Branch: feat/p00-t04-initialize-prisma
Goal: Initialize Prisma schema with core models (User, Role, Permission, Branch, Dept, Warehouse)

Depends on: P00-T03 (Docker Compose)
Utilities used: None

Steps:
- [x] 1. Create branch `feat/p00-t04-initialize-prisma` from the P00-T03 workspace branch
- [x] 2. Install Prisma CLI, Prisma Client, and seed dependencies
- [x] 3. Initialize Prisma configuration and `prisma/schema.prisma`
- [x] 3. Configure core models: User, Role, Permission, Branch, Department, and Warehouse
- [x] 4. Configure UUIDv7 primary keys with a PostgreSQL function using pgcrypto
- [x] 4. Add soft delete (`deleted_at`) to all models
- [x] 4. Add audit fields (`createdAt`, `updatedAt`, `createdById`, `updatedById`, `version`) to all models
- [x] 5. Run `pnpm db:generate` to generate Prisma Client
- [x] 6. Seed roles, permissions, organization defaults, UOMs, tax groups, and reference data
- [x] 7. Verify generated Prisma Client types and database migration status
- [x] 7. Commit changes and push to remote
- [x] 7. Verify Prisma Studio is accessible at `http://localhost:5555`

Done when: Prisma schema is initialized with core models, Prisma Client generated, seed data populated, and Prisma Studio accessible.

Notes for me: Ensure all models include the BaseModel pattern (createdAt, updatedAt, deletedAt, createdById, updatedById, version). Enable PostgreSQL extensions (uuid-ossp, pgcrypto) and the UUIDv7 function in an initial migration. Seed data should include: System roles, all permissions, role-permission mapping, default branches, default departments, default warehouses, UOMs (KG, G, L, ML, PCS, BOX, PALLET, M, M2, M3), tax groups, Egyptian governorates, admin user, leave types, salary components, holiday calendar, number sequences.

---