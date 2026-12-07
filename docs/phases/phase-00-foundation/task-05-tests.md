# Task P00-T05: Initialize Tests
Phase: phase-00-foundation | Sub-phase: sub-05-tests | Status: [x] complete
Branch: feat/p00-t05-initialize-tests
Goal: Set up Vitest and Playwright, write initial tests for packages

Depends on: P00-T04 (Prisma schema initialized)
Utilities used: None

Steps:
- [x] 1. Create `feat/p00-t05-initialize-tests` from the P00-T04 feature branch.
- [x] 2. Install Vitest, V8 coverage, and Playwright; retain the API's existing Vitest setup.
- [x] 3. Configure root Vitest and package configs for ui, types, config, api, and web.
- [x] 4. Add compile-time contract tests for `@bme-erp/types`.
- [x] 5. Add schema validation tests for `@bme-erp/config`.
- [x] 6. Configure Playwright projects for the web app and API, including their test environment.
- [x] 7. Add passing E2E smoke tests for the existing web and API routes.
- [ ] 8. Add an active login-flow E2E test when authentication is implemented.
- [x] 9. Add the root test and coverage scripts:
  - "test": "vitest run"
  - "test:types": "vitest run --typecheck"
  - "test:e2e": "playwright test"
  - "test:coverage": "vitest run --coverage"

Done when: Vitest and Playwright are configured, package tests and current-route E2E smoke tests pass, and root scripts are updated. The login-flow E2E remains skipped because the application does not yet include login or dashboard routes.

Notes: Vitest uses Node.js for the current package tests. Playwright uses Chromium for browser tests and APIRequestContext for the API smoke test. Set `PLAYWRIGHT_WEB_BASE_URL` or `PLAYWRIGHT_API_BASE_URL` to override the local base URLs. Set `E2E_LOGIN_EMAIL` and `E2E_LOGIN_PASSWORD` when the skipped login test is enabled in a later authentication task. Coverage reports are written under `coverage/`.

---