import { test, expect } from '@playwright/test';
import { mockApi } from './api';

// Each kind of text that is not said, and text that is, as the office marks it.
const NOT_SAID = {
  heading: '<h2>Venite</h2>',
  incipit: '<h4 class="subheading">Beatus vir</h4>',
  argumentum: '<span class="argumentum"><em>Of Christ</em></span>',
  citation: '<h5>Psalm 95:1-7</h5>',
  rubric: '<p class="rubric"><em>All stand.</em></p>',
  verseNumber: '<p><sup class="verse-number">1</sup></p>',
  chapterNumber: '<p><span class="chapternum">2</span></p>',
  asterisk: '<p><span class="verse-asterisk">*</span></p>',
  hymnCredit: '<p class="office-hymn__credit">The English Hymnal</p>',
};
// The words, and the name of the office, stay black.
const BLACK = {
  words: '<p>O Lord, open our lips;</p>',
  bookTitle: '<h1 class="reader-title__name">Daily Midday Prayer</h1>',
};

async function colors(page, setting) {
  await mockApi(page);
  await page.addInitScript((value) => {
    localStorage.setItem('CapacitorStorage.rubricStyle', value);
  }, setting);
  await page.goto('/office/morning_prayer/2026/12/1');
  await expect(page.getByText('Grace to you and peace.')).toBeVisible();
  return page.evaluate(
    (samples) => {
      const book = document.querySelector('.book');
      const probe = document.createElement('p');
      probe.style.color = 'var(--season-red)';
      document.body.append(probe);
      const red = getComputedStyle(probe).color;
      const isRed = (el) => getComputedStyle(el).color === red;
      const found = Object.entries(samples).map(([name, html]) => {
        const box = document.createElement('div');
        box.innerHTML = html;
        book.append(box);
        let el = box;
        while (el.firstElementChild) el = el.firstElementChild;
        return [name, isRed(el)];
      });
      found.push([
        'officeName',
        isRed(document.querySelector('.office-title__name')),
      ]);
      return Object.fromEntries(found);
    },
    { ...NOT_SAID, ...BLACK }
  );
}

test('with red rubrics, all that is not said is red', async ({ page }) => {
  const { words, officeName, bookTitle, ...rest } = await colors(page, 'red');
  expect({ words, officeName, bookTitle }).toEqual({
    words: false,
    officeName: false,
    bookTitle: false,
  });
  expect(Object.keys(rest).filter((name) => !rest[name])).toEqual([]);
});

test('with italic rubrics, nothing is red', async ({ page }) => {
  const found = await colors(page, 'italic');
  expect(Object.keys(found).filter((name) => found[name])).toEqual([]);
});

for (const [setting, style] of [
  ['red', 'normal'],
  ['italic', 'italic'],
]) {
  test(`argumenta are ${style} with ${setting} rubrics`, async ({ page }) => {
    await colors(page, setting);
    await expect(page.locator('.book .argumentum em')).toHaveCSS(
      'font-style',
      style
    );
  });

  test(`so is a psalm page's, with ${setting} rubrics`, async ({ page }) => {
    await mockApi(page);
    await page.route('**/psalms/1/', (route) =>
      route.fulfill({
        json: { number: 1, latin_title: 'Beatus vir', verses: [] },
        headers: { 'access-control-allow-origin': '*' },
      })
    );
    await page.addInitScript((value) => {
      localStorage.setItem('CapacitorStorage.rubricStyle', value);
      localStorage.setItem('CapacitorStorage.psalmArgumenta', 'true');
    }, setting);
    await page.goto('/psalm/1');
    await expect(page.locator('.page-lede .argumentum em')).toHaveCSS(
      'font-style',
      style
    );
    // The link to its source is no other color than the words beside it.
    const link = page.locator('.page-lede .argumentum a');
    await expect(link).toBeVisible();
    expect(
      await link.evaluate(
        (a) =>
          getComputedStyle(a).color === getComputedStyle(a.parentElement).color
      )
    ).toBe(true);
  });
}
