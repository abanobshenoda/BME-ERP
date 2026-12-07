import { expect, test } from '@playwright/test';

test('web homepage renders the current starter page', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', {
      name: /to get started, edit the page\.tsx file/i,
    }),
  ).toBeVisible();
});
