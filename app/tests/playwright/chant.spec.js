import { test, expect } from '@playwright/test';
import { mockApi } from './api';

const CHANT = '**/src/chant/ChantedLines.vue*';

async function turnChantOn(page) {
  await page.goto('/office/morning_prayer/2026/12/1');
  await page.getByRole('button', { name: 'Chant', exact: true }).click();
  await page.getByText('Officiant', { exact: true }).click();
}

test('turning chant on draws the staves and keeps the words', async ({
  page,
}) => {
  await mockApi(page);
  await turnChantOn(page);
  await expect(page.locator('#main .staff').first()).toBeVisible();
  await expect(page.locator('#main')).toContainText('Grace to you and peace.');
});

test('the office stays when chant can’t be downloaded, even after a reload', async ({
  page,
}) => {
  await mockApi(page);
  await page.route(CHANT, (route) => route.abort());
  await turnChantOn(page);
  await expect(page.getByText('Chant could not be shown')).toBeVisible();
  await expect(page.locator('#main')).toContainText('Grace to you and peace.');
  await page.reload();
  await expect(page.locator('#main')).toContainText('Grace to you and peace.');
});
