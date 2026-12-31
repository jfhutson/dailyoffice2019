import { test, expect } from '@playwright/test';
import { mockApi, OFFICE } from './api';

const SOURCE = '1979 Daily Office Lectionary, Year One: Tuesday, 1 Advent';

// The book view of an office, with a source for each of its headings
async function openBook(page) {
  const office = structuredClone(OFFICE);
  office.modules
    .flatMap(({ lines }) => lines)
    .filter((line) => line.line_type === 'heading')
    .forEach((line) => (line.source = SOURCE));
  await mockApi(page);
  await page.route(/api\.test.*\/office\//, (route) =>
    route.fulfill({
      json: office,
      headers: { 'access-control-allow-origin': '*' },
    })
  );
  await page.goto('/office/morning_prayer/2026/12/1');
  await page.getByRole('button', { name: /book/i }).first().click();
  await page.locator('.reader__hint').click();
  // The toolbars show for a moment, and the first page lifts its corner.
  await expect(page.locator('.reader.has-chrome')).toHaveCount(1);
  await expect(page.locator('.reader.has-chrome')).toHaveCount(0);
  await page.waitForTimeout(1500);
}

test.describe('in the book view on a phone', () => {
  test.use({ viewport: { width: 320, height: 640 }, hasTouch: true });

  test('a tap on a heading shows its source, and turns no page', async ({
    page,
  }) => {
    await openBook(page);
    const reader = page.locator('.reader');
    const position = reader.locator('p[aria-live]');
    const first = await position.textContent();
    await reader.getByRole('button', { name: 'Opening Sentence' }).tap();
    const tip = reader.getByRole('tooltip');
    await expect(tip).toHaveText(SOURCE);
    // Over the page, and all of it on the screen
    const inSight = await tip.evaluate((el) => {
      const { left, right, top, bottom } = el.getBoundingClientRect();
      return (
        left >= 0 &&
        right <= window.innerWidth &&
        top >= 0 &&
        bottom <= window.innerHeight &&
        !el.closest('.reader__window')
      );
    });
    expect(inSight).toBe(true);
    await expect(position).toHaveText(first);
    await expect(reader.locator('.reader__section')).not.toContainText('1979');
    await page.touchscreen.tap(300, 320);
    await expect(tip).toHaveCount(0);
    await expect(position).not.toHaveText(first);
  });
});

test('Tab brings the page of a heading, and Escape closes only its source', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 640 });
  await openBook(page);
  const reader = page.locator('.reader');
  const title = reader.getByRole('button', { name: 'The First Lesson' });
  await reader.getByRole('button', { name: 'Psalm 134' }).focus();
  await page.keyboard.press('Tab');
  await expect(title).toBeFocused();
  await expect(reader.locator('p[aria-live]')).toHaveText(/^Page 2 /);
  const left = await title.evaluate((el) => el.getBoundingClientRect().left);
  expect(left).toBeGreaterThan(0);
  expect(left).toBeLessThan(390);
  await expect(reader.getByRole('tooltip')).toHaveText(SOURCE);
  await page.keyboard.press('Escape');
  await expect(reader.getByRole('tooltip')).toHaveCount(0);
  await expect(reader).toBeVisible();
});
