import { test, expect } from '@playwright/test';

test('nav has projects and resume', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /projects/i }).click();
  await expect(page).toHaveURL(/\/projects$/);

  await page.getByRole('link', { name: /resume/i }).click();
  await expect(page).toHaveURL(/\/resume$/);
  await expect(page.getByRole('heading', { name: /resume/i })).toBeVisible();
});
