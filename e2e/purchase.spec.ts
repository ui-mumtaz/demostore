import { expect, test } from '@playwright/test';

test('a customer can buy a mug with a discount', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Search products').fill('mug');
  await page.getByRole('article').filter({ hasText: 'Ceramic Mug' }).getByRole('button').click();

  await page.getByRole('link', { name: 'Cart (1)' }).click();
  await page.getByLabel('Discount code').fill('save10');
  await expect(page.getByText('Total: $9.00')).toBeVisible();

  await page.getByRole('link', { name: 'Go to checkout' }).click();
  await page.getByLabel('Full name').fill('Sara Demo');
  await page.getByLabel('Address').fill('1 Sample Street');
  await page.getByLabel('Postcode').fill('12345');
  await page.getByLabel('Phone number 1').fill('555 0100');
  await page.getByRole('button', { name: 'Place order' }).click();

  await expect(page.getByText('Thank you, Sara Demo')).toBeVisible();
});
