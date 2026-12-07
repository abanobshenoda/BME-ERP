import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    projects: [
      './packages/ui/vitest.config.ts',
      './packages/types/vitest.config.ts',
      './packages/config/vitest.config.ts',
      './apps/api/vitest.config.ts',
      './apps/web/vitest.config.ts',
    ],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      reportsDirectory: './coverage',
      include: ['apps/api/src/**/*.ts', 'packages/config/src/**/*.ts'],
      exclude: ['**/*.spec.ts', '**/*.test.ts', '**/*.test-d.ts'],
    },
  },
});
