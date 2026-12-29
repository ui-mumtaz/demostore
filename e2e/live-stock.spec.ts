import { expect, test } from '@playwright/test';

test('the store shows new stock without a refresh', async ({ page, request }) => {
  const bottle = 'http://localhost:4510/api/products/5';
  const { stock } = await (await request.get(bottle)).json();
  await page.goto('/products/5');
  await expect(page.getByText(/in stock|left/)).toBeVisible();

  await request.patch(bottle, { data: { stock: 3 } });

  await expect(page.getByText('Only 3 left')).toBeVisible();
  await request.patch(bottle, { data: { stock } });
});
