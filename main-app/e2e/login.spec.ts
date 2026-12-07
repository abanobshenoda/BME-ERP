import { expect, test } from '@playwright/test';

test.describe('login flow', () => {
  test.skip(
    true,
    'Enable when the authentication UI and API are implemented.',
  );

  test('signs in and opens the dashboard', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill(process.env.E2E_LOGIN_EMAIL ?? '');
    await page
      .getByLabel('Password')
      .fill(process.env.E2E_LOGIN_PASSWORD ?? '');
    await page.getByRole('button', { name: /log in|sign in/i }).click();

    await expect(page).toHaveURL(/\/dashboard$/);
  });
});
