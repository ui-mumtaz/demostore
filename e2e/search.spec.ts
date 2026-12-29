import { expect, test } from '@playwright/test';

test('the search shows only the mug', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('article')).toHaveCount(6);

  await page.getByLabel('Search products').fill('mug');
  await page.waitForTimeout(520);
  expect(await page.getByRole('article').count()).toBe(1);
});
