import { test, expect } from '@playwright/test';
import { mockApi } from './api';

test('a short paragraph holds its initial clear of the next one', async ({
  page,
}) => {
  await mockApi(page);
  await page.goto('/office/morning_prayer/2026/12/1');
  await expect(page.getByText('Grace to you and peace.')).toBeVisible();
  const { lineHeight, heights } = await page.evaluate(() => {
    const reading = document.createElement('div');
    reading.className = 'officeHTML';
    reading.innerHTML =
      '<p class="drop-cap drop-cap--woodcut">There came some Sadducees.</p>' +
      '<p class="drop-cap drop-cap--lombardic">David calls him Lord.</p>' +
      '<p class="drop-cap drop-cap--lombardic">And he said to them.</p>';
    document.querySelector('.book, #main').append(reading);
    const paragraphs = [...reading.children];
    return {
      lineHeight: parseFloat(getComputedStyle(paragraphs[0]).lineHeight),
      heights: paragraphs.map((p) => p.getBoundingClientRect().height),
    };
  });
  // One line of text each, beside initials three and two lines tall.
  expect(heights[0]).toBeGreaterThan(2 * lineHeight);
  expect(heights[1]).toBeGreaterThan(1.4 * lineHeight);
  expect(heights[2]).toBeGreaterThan(1.4 * lineHeight);
});
