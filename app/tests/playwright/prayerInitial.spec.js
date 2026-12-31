import { test, expect } from '@playwright/test';
import { mockApi, OFFICE } from './api';

// Prayers with a painted letter, each under a heading and a rubric. Their
// lengths differ, so that some start near a page's foot.
const OPENINGS = [
  'Lighten our darkness, we beseech you, O Lord; ',
  'O God, the author of peace and lover of concord, ',
  'Almighty God, you have given us grace at this time, ',
  'O Lord, our heavenly Father, almighty and everlasting God, ',
];
const REST = 'that among the changes of this world our hearts may be fixed. ';
const PRAYERS = Array.from({ length: 16 }, (_, index) => [
  { line_type: 'heading', content: `Prayer ${index + 1}` },
  { line_type: 'rubric', content: 'The Officiant says' },
  {
    line_type: 'leader',
    content: OPENINGS[index % 4] + REST.repeat(3 + (index % 5)),
    drop_cap: true,
  },
  { line_type: 'congregation', content: 'Amen.' },
]).flat();

test.beforeEach(async ({ page }) => {
  await mockApi(page);
  await page.route(/api\.test\/.*\/office\//, (route) =>
    route.fulfill({
      json: { ...OFFICE, modules: [{ name: 'Prayers', lines: PRAYERS }] },
      headers: { 'access-control-allow-origin': '*' },
    })
  );
  await page.addInitScript(() =>
    window.localStorage.setItem('CapacitorStorage.dropCaps', 'true')
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/office/morning_prayer/2026/12/1');
  await expect(page.locator('.prayer-initial')).toHaveCount(16);
});

test('the letter stands for the prayer’s own first letter', async ({
  page,
}) => {
  const [picture, second] = await page.evaluate(async () => {
    await document.fonts.ready;
    const image = document.querySelector('.prayer-initial img');
    await image.decode();
    const paragraph = image.closest('div').querySelector('p');
    const texts = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
    let text = texts.nextNode();
    while (!text.data.trim()) text = texts.nextNode();
    const letter = document.createRange();
    letter.setStart(text, 1);
    letter.setEnd(text, 2);
    return [image, letter].map((shown) => {
      const { left, right, top, width } = shown.getBoundingClientRect();
      return { left, right, top, width };
    });
  });
  expect(picture.width).toBeGreaterThan(60);
  // The second letter comes right after the picture: a first one between them
  // would take more room.
  expect(second.left - picture.right).toBeGreaterThan(5);
  expect(second.left - picture.right).toBeLessThan(20);
  expect(Math.abs(second.top - picture.top)).toBeLessThan(15);
});

test('the book view keeps each letter with its heading and its prayer', async ({
  page,
}) => {
  await page.getByRole('button', { name: 'Book view' }).first().click();
  await expect(page.locator('.reader__flow .prayer-initial')).toHaveCount(16);
  await page.waitForTimeout(1000);
  const pages = await page.evaluate(() => {
    const flow = document.querySelector('.reader__flow');
    const { columnWidth, columnGap } = getComputedStyle(flow);
    const step = parseFloat(columnWidth) + parseFloat(columnGap);
    const { left } = flow.getBoundingClientRect();
    const pageOf = (box) => Math.floor((box.left - left + 2) / step);
    return [...flow.querySelectorAll('.prayer-initial')].map((letter) => {
      const line = letter.parentElement;
      const heading = line.previousElementSibling.previousElementSibling;
      const words = document.createRange();
      words.selectNodeContents(line.querySelector('p'));
      return {
        // More than one if a page's end cuts the picture.
        letter: [...letter.firstElementChild.getClientRects()].map(pageOf),
        heading: pageOf(heading.firstElementChild.getClientRects()[0]),
        words: pageOf([...words.getClientRects()].find((r) => r.width > 5)),
      };
    });
  });
  for (const { letter, heading, words } of pages) {
    expect(letter).toEqual([words]);
    expect(heading).toBe(words);
  }
  // Not all on one page, which would show nothing.
  expect(pages.at(-1).words).toBeGreaterThan(3);
});

test('a letter lines up with the text, and its tail hangs in the margin', async ({
  page,
}) => {
  const content = `Almighty and most merciful Father, ${REST.repeat(9)}`;
  const lines = [{ line_type: 'leader', content, drop_cap: true }];
  await page.route(/api\.test\/.*\/office\//, (route) =>
    route.fulfill({
      json: { ...OFFICE, modules: [{ name: 'Confession', lines }] },
      headers: { 'access-control-allow-origin': '*' },
    })
  );
  // Wide enough for the whole tail; and a phone, where it stays on the screen
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 844 });
    // Another day: the first one's office is kept for offline use. On this one
    // the Confession has the letter with a tail (OTHERS in prayerInitials.js).
    await page.goto('/office/morning_prayer/2026/12/3');
    await expect(
      page.locator('.prayer-initial img[src$="/confession.webp"]')
    ).toHaveCount(1);
    const { tail, letter, text } = await page.evaluate(() => {
      const link = document.querySelector('.prayer-initial');
      const box = link.getBoundingClientRect();
      const edge = Number(link.style.getPropertyValue('--edge'));
      return {
        tail: box.left,
        letter: box.left + edge * box.height,
        text: link.closest('div').getBoundingClientRect().left,
      };
    });
    expect(tail).toBeGreaterThanOrEqual(0);
    expect(tail).toBeLessThan(text - 5);
    if (width > 1000) expect(Math.abs(letter - text)).toBeLessThan(1);
  }
});

test('the stem of a K rises beside a heading, and the text is level with the rest', async ({
  page,
}) => {
  const lines = [
    { line_type: 'subheading', content: 'A Collect for Mission' },
    {
      line_type: 'leader',
      content: `Keep watch, dear Lord, ${REST.repeat(9)}`,
      drop_cap: true,
    },
  ];
  await page.route(/api\.test\/.*\/office\//, (route) =>
    route.fulfill({
      json: { ...OFFICE, modules: [{ name: 'Prayers', lines }] },
      headers: { 'access-control-allow-origin': '*' },
    })
  );
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 844 });
    // On this day the prayer has the K with a priest at the altar.
    await page.goto('/office/compline/2026/12/2');
    const picture = page.locator('.prayer-initial img[src$="/watch.webp"]');
    await expect(picture).toHaveCount(1);
    const { letter, text, stem, heading } = await page.evaluate(() => {
      const link = document.querySelector('.prayer-initial');
      const box = link.getBoundingClientRect();
      const top = Number(link.style.getPropertyValue('--top'));
      return {
        letter: box.top + top * box.height,
        stem: box.top,
        text: link.parentElement.querySelector('p').getBoundingClientRect().top,
        heading: document.querySelector('h4.subheading').getBoundingClientRect()
          .bottom,
      };
    });
    // The letter starts a little below the top of the first line, as others do.
    expect(letter - text).toBeGreaterThan(0);
    expect(letter - text).toBeLessThan(14);
    expect(stem).toBeLessThan(heading);
  }
});
