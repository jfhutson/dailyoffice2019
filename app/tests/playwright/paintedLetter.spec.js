import { test, expect } from '@playwright/test';
import { mockApi } from './api';

// The painted alphabet: letters drawn as backgrounds of ::first-letter, which
// must leave the text beside and below them clear.
test('a painted letter has its picture, clear of the text around it', async ({
  page,
}) => {
  await mockApi(page);
  await page.addInitScript(() => {
    window.localStorage.setItem('CapacitorStorage.dropCaps', 'true');
    window.localStorage.setItem('CapacitorStorage.initialStyle', 'color');
  });
  await page.goto('/office/morning_prayer/2026/12/1');
  await expect(page.getByText('Grace to you and peace.')).toBeVisible();
  const letters = await page.evaluate(async () => {
    const reading = document.createElement('div');
    reading.className = 'officeHTML';
    const words = ' came some Sadducees'.repeat(20);
    const opening = (kind, text) =>
      `<p class="drop-cap drop-cap--${kind} drop-cap--painted" style="--painted-letter: 76%">${text}</p>`;
    reading.innerHTML =
      opening('woodcut', `There${words}`) +
      opening('lombardic', `There${words}`) +
      opening('woodcut', 'There.') +
      opening('lombardic', 'After it.');
    document.querySelector('.book, #main').append(reading);
    await document.fonts.load('20px "Painted Letters"');
    await document.fonts.ready;
    const rest = (p) => {
      const range = document.createRange();
      range.setStart(p.firstChild, 1);
      range.setEnd(p.firstChild, p.firstChild.length);
      const [first, ...lines] = [...range.getClientRects()];
      const left = p.getBoundingClientRect().left;
      return {
        first: first.left - left,
        beside: lines.filter((box) => box.left - left > 5).length,
      };
    };
    const [flowers, gold, short, after] = reading.children;
    const lineHeight = parseFloat(getComputedStyle(flowers).lineHeight);
    return {
      flowers: rest(flowers),
      gold: rest(gold),
      background: getComputedStyle(flowers, '::first-letter').backgroundImage,
      room:
        (after.getBoundingClientRect().top -
          short.getBoundingClientRect().top) /
        lineHeight,
    };
  });
  expect(letters.background).toContain('painted/letters/flowers.webp');
  // Three lines and two, counting the first
  expect(letters.flowers.beside).toBe(2);
  expect(letters.gold.beside).toBe(1);
  expect(letters.flowers.first).toBeGreaterThan(letters.gold.first);
  expect(letters.room).toBeGreaterThan(2.5);
});

test('the setting opens three styles, each with its letters', async ({
  page,
}) => {
  await mockApi(page);
  await page.addInitScript(() => {
    window.localStorage.setItem('CapacitorStorage.settingsPane', 'display');
  });
  await page.goto('/settings');
  const toggle = page.getByRole('switch', { name: 'Show initials' });
  await expect(page.getByRole('radio', { name: /Woodcuts/ })).toHaveCount(0);
  await toggle.click();
  const styles = page.getByRole('radiogroup', { name: 'Style of initials' });
  await expect(styles.getByRole('radio')).toHaveCount(3);
  await styles.getByText('Woodcuts', { exact: true }).click();
  await expect(styles.getByRole('radio', { name: /Woodcuts/ })).toBeChecked();
});
