import { expect, test } from '@playwright/test';

test('a customer can write a review', async ({ page }) => {
  const text = `Good cap ${Date.now()}`;
  await page.goto('/products/6');
  await page.getByLabel('Your name').fill('Sara Demo');
  await page.getByLabel('4 stars').check();
  await page.getByLabel('Your review').fill(text);
  await page.getByRole('button', { name: 'Send review' }).click();

  await expect(page.getByText(text)).toBeVisible();
  await page.reload();
  await expect(page.getByText(text)).toBeVisible();
});
