import { test, expect } from '@playwright/test';
import { mockApi } from './api';

test('opens an office', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await mockApi(page);
  await page.goto('/office/morning_prayer/2026/12/1');
  await expect(page).toHaveTitle(/Daily Office/);
  await expect(page.getByText('Grace to you and peace.')).toBeVisible();
  expect(errors).toEqual([]);
});
