# Task P00-T02: Create Monorepo Structure
Phase: phase-00-foundation | Sub-phase: sub-02-monorepo | Status: [x] complete
Branch: feat/p00-t02-create-monorepo
Goal: Set up Turborepo monorepo with pnpm workspace for web, api, and packages

Depends on: P00-T01 (Repository initialized)
Utilities used: None

Steps:
- [x] 1. Update main and create the branch: git checkout main && git pull && git checkout -b feat/p00-t02-create-monorepo
- [x] 2. Install pnpm with corepack: corepack enable && corepack prepare pnpm@8.15.0 --activate
- [x] 3. Initialize Turborepo: pnpm init turbo@latest
- [x] 4. Configure pnpm-workspace.yaml at root with packages and apps directories
- [x] 4. Create apps/ directory structure (web/, api/)
- [x] 5. Create packages/ directory structure (ui/, types/, config/, eslint-config/, scripts/)
- [x] 5. Create root package.json with workspaces configuration
- [x] 6. Test pnpm install across the workspace
- [x] 7. Verify Turborepo configuration with pnpm turbo graph
- [ ] 8. Commit changes: git commit -m "feat: set up Turborepo monorepo structure with web, api, and packages"
- [ ] 8. Push to remote: git push -u origin feat/p00-t02-create-monorepo

Done when: Turborepo monorepo is properly configured with pnpm workspace, all directories created, and pnpm install works across the workspace.

Notes for me: Ensure the turbo.json file is created at root with appropriate task pipeline configuration. The workspace.yaml should reference all packages and apps correctly. Test that pnpm --filter works for each package and app.

---