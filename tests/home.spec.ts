import { test, expect } from '@playwright/test';

test('home loads and has projects link', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /hi, i'm adnin/i })).toBeVisible();
  await page.getByRole('link', { name: /view projects/i }).click();
  await expect(page).toHaveURL(/\/projects$/);
});
