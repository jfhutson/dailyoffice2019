import { test, expect } from '@playwright/test';
import { mockApi, OFFICE } from './api';

// Psalms 120 to 134, from one verse long to four, in black and white: each
// opens with its engraving, which is taller than the shortest of them.
const LETTERS = 'WIIUITWEBMOLLBB';
const PSALMS = [...LETTERS].flatMap((letter, index) => [
  { line_type: 'heading', content: `Psalm ${120 + index}` },
  { line_type: 'subheading', content: 'Canticum graduum' },
  ...Array.from({ length: 1 + (index % 4) }, (_, verse) => [
    {
      line_type: 'leader',
      preface: verse + 1,
      indented: 'hangingIndent',
      content: `${verse ? 'And' : letter} would I sing to the Lord; *`,
    },
    {
      line_type: 'leader',
      indented: 'indent',
      content: 'for the Lord has done great things for us.',
    },
  ]).flat(),
]);

async function open(page, width, height) {
  await mockApi(page);
  await page.route(/api\.test\/.*\/office\//, (route) =>
    route.fulfill({
      json: { ...OFFICE, modules: [{ name: 'Psalms', lines: PSALMS }] },
      headers: { 'access-control-allow-origin': '*' },
    })
  );
  await page.addInitScript(() => {
    window.localStorage.setItem('CapacitorStorage.dropCaps', 'true');
    window.localStorage.setItem('CapacitorStorage.initialStyle', 'black');
  });
  await page.setViewportSize({ width, height });
  await page.goto('/office/morning_prayer/2026/12/1');
  await expect(page.locator('.prayer-initial')).toHaveCount(LETTERS.length);
}

for (const width of [390, 1100]) {
  test(`an engraving stands clear of the text and of the next psalm (${width}px)`, async ({
    page,
  }) => {
    await open(page, width, 844);
    const clashes = await page.evaluate(async () => {
      await document.fonts.ready;
      const pictures = [...document.querySelectorAll('.prayer-initial img')];
      await Promise.all(pictures.map((picture) => picture.decode()));
      const boxesOf = (element) => {
        const words = document.createRange();
        words.selectNodeContents(element);
        return [...words.getClientRects()].filter((box) => box.width > 2);
      };
      const lines = [...document.querySelectorAll('#main :is(h2, h3, h4, p)')];
      return pictures.flatMap((picture) => {
        const { left, right, top, bottom } = picture.getBoundingClientRect();
        return lines
          .filter((line) =>
            boxesOf(line).some(
              (box) =>
                box.top < bottom - 3 &&
                box.bottom > top + 3 &&
                (line.tagName !== 'P' ||
                  (box.left < right - 3 && box.right > left + 3))
            )
          )
          .map((line) => `${picture.alt}: ${line.textContent}`);
      });
    });
    expect(clashes).toEqual([]);
  });
}

test('an engraved letter starts level with the first line of its text', async ({
  page,
}) => {
  await open(page, 1100, 844);
  const offsets = await page.evaluate(async () => {
    await document.fonts.ready;
    const pen = document.createElement('canvas').getContext('2d');
    return [...document.querySelectorAll('.prayer-initial')].map((letter) => {
      const text = letter.parentElement.querySelector('p');
      const style = getComputedStyle(text);
      pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const capital = pen.measureText('H');
      const line =
        text.getBoundingClientRect().top +
        (parseFloat(style.lineHeight) -
          capital.fontBoundingBoxAscent -
          capital.fontBoundingBoxDescent) /
          2 +
        capital.fontBoundingBoxAscent -
        capital.actualBoundingBoxAscent;
      // Some letters start lower than their pictures, under a scene.
      const drop = letter.parentElement.querySelector('.prayer-initial-drop');
      const low = Number(drop?.style.getPropertyValue('--top') || 0);
      const { top, height } = letter.firstElementChild.getBoundingClientRect();
      return (top + low * height - line) / parseFloat(style.fontSize);
    });
  });
  // Of Psalms 120, 126, 132 and 134
  await expect(page.locator('.prayer-initial-drop')).toHaveCount(4);
  // In em: from a little above the first line's capitals to their tops.
  for (const offset of offsets) {
    expect(offset).toBeLessThanOrEqual(0);
    expect(offset).toBeGreaterThan(-0.35);
  }
});

test('the book view keeps each engraving with its psalm’s number and words', async ({
  page,
}) => {
  await open(page, 390, 844);
  await page.getByRole('button', { name: 'Book view' }).first().click();
  await expect(page.locator('.reader__flow .prayer-initial')).toHaveCount(
    LETTERS.length
  );
  await page.waitForTimeout(1000);
  const pages = await page.evaluate(() => {
    const flow = document.querySelector('.reader__flow');
    const { columnWidth, columnGap } = getComputedStyle(flow);
    const step = parseFloat(columnWidth) + parseFloat(columnGap);
    const { left } = flow.getBoundingClientRect();
    const pageOf = (box) => Math.floor((box.left - left + 2) / step);
    return [...flow.querySelectorAll('.prayer-initial')].map((letter) => {
      const line = letter.parentElement;
      const number = line.previousElementSibling.previousElementSibling;
      const words = document.createRange();
      words.selectNodeContents(line.querySelector('p'));
      return {
        number: pageOf(number.firstElementChild.getClientRects()[0]),
        // More than one if a page's end cuts the picture.
        letter: [...letter.firstElementChild.getClientRects()].map(pageOf),
        words: pageOf([...words.getClientRects()].find((r) => r.width > 5)),
      };
    });
  });
  for (const { number, letter, words } of pages) {
    expect(letter).toEqual([words]);
    expect(number).toBe(words);
  }
  // Not all on one page, which would show nothing.
  expect(pages.at(-1).words).toBeGreaterThan(3);
});
