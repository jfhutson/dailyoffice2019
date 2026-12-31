import { test, expect } from '@playwright/test';
import { mockApi, OFFICE } from './api';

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

test('a short opening verse holds its woodcut before an audio marker', async ({
  page,
}) => {
  await mockApi(page);
  await page.goto('/office/morning_prayer/2026/12/1');
  await expect(page.getByText('Grace to you and peace.')).toBeVisible();
  const { lineHeight, height } = await page.evaluate(() => {
    const reading = document.createElement('div');
    reading.className = 'officeHTML';
    // As the server sends the King James Version, a paragraph to each verse.
    reading.innerHTML =
      '<p class="drop-cap drop-cap--woodcut">In the last day.</p>' +
      '<span data-line-id="secondreading_1"></span> ' +
      '<p class="drop-cap drop-cap--lombardic">He that believeth on me.</p>';
    document.querySelector('.book, #main').append(reading);
    const opening = reading.firstChild;
    return {
      lineHeight: parseFloat(getComputedStyle(opening).lineHeight),
      height: opening.getBoundingClientRect().height,
    };
  });
  expect(height).toBeGreaterThan(2 * lineHeight);
});

test('the second line clears an initial that follows a cross', async ({
  page,
}) => {
  await mockApi(page);
  await page.goto('/office/morning_prayer/2026/12/1');
  await expect(page.getByText('Grace to you and peace.')).toBeVisible();
  const lefts = await page.evaluate(async () => {
    const line = document.createElement('p');
    line.className = 'drop-cap';
    line.innerHTML =
      '<span class="sign-of-the-cross sign-of-the-cross--leading" role="img">✠</span> ' +
      'Therefore stay awake, for you do not know when '.repeat(6);
    document.querySelector('.book, #main').append(line);
    await document.fonts.ready;
    const text = line.lastChild;
    const boxes = [];
    // From the second letter on: the first is the initial.
    for (let i = text.data.indexOf('h'); i < text.data.length; i += 1) {
      if (!text.data[i].trim()) continue;
      const range = document.createRange();
      range.setStart(text, i);
      range.setEnd(text, i + 1);
      boxes.push(range.getBoundingClientRect());
    }
    const lineHeight = parseFloat(getComputedStyle(line).lineHeight);
    const second = boxes.find((b) => b.top > boxes[0].top + lineHeight * 0.6);
    return { first: boxes[0].left, second: second.left };
  });
  expect(lefts.second).toBeGreaterThan(lefts.first - 2);
});

test('in the book view, text over several pages is not indented after a short opening', async ({
  page,
}) => {
  const words = 'and the word of the Lord came to him again '.repeat(40);
  const content = `<p>Then Job answered.</p><p>Truly ${words}</p>`;
  await mockApi(page);
  await page.route(/api\.test\/.*\/office\//, (route) =>
    route.fulfill({
      json: {
        ...OFFICE,
        modules: [
          { name: 'First Reading', lines: [{ line_type: 'html', content }] },
        ],
      },
      headers: { 'access-control-allow-origin': '*' },
    })
  );
  await page.addInitScript(() => {
    window.localStorage.setItem('CapacitorStorage.dropCaps', 'true');
    window.localStorage.setItem('CapacitorStorage.initialStyle', 'color');
  });
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto('/office/morning_prayer/2026/12/1');
  await page.getByRole('button', { name: 'Book view' }).first().click();
  const text = page.locator('.reader__flow .officeHTML p').nth(1);
  await expect(text).toHaveClass(/drop-cap--painted/);
  await page.waitForTimeout(1000);
  const { pages, padding } = await text.evaluate((p) => ({
    pages: p.getClientRects().length,
    padding: getComputedStyle(p).paddingInlineStart,
  }));
  expect(pages).toBeGreaterThan(1);
  expect(padding).toBe('0px');
});
