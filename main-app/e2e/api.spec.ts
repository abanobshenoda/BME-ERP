import { expect, test } from '@playwright/test';

test('API root responds successfully', async ({ request }) => {
  const response = await request.get('/');

  expect(response.status()).toBe(200);
  expect(await response.text()).toBe('Hello World!');
});
