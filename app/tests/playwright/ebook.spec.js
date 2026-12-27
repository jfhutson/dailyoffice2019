import { Buffer } from 'node:buffer';
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { test, expect } from '@playwright/test';
import { strFromU8, unzipSync } from 'fflate';
import { mockApi } from './api';

// The W3C's EPUB validator (needs Java): EPUBCHECK_JAR, or a copy unpacked in
// the repository's root folder.
const EPUBCHECK_JAR =
  process.env.EPUBCHECK_JAR ||
  fileURLToPath(
    new URL(
      '../../../epubcheck-5.4.0/epubcheck-5.4.0/epubcheck.jar',
      import.meta.url
    )
  );

test('makes and downloads a valid e-book', async ({ page }, testInfo) => {
  testInfo.setTimeout(120000); // EPUBCheck alone can take 20 seconds.
  await page.clock.setFixedTime(new Date('2026-12-01T12:00:00'));
  await mockApi(page);
  // Everything that adds fonts and markup to the book.
  await page.addInitScript(() => {
    window.localStorage.setItem('CapacitorStorage.dropCaps', 'true');
    window.localStorage.setItem('CapacitorStorage.signOfTheCross', 'true');
    window.localStorage.setItem('CapacitorStorage.rubricStyle', 'red');
    window.localStorage.setItem('CapacitorStorage.psalmArgumenta', 'true');
  });
  await page.goto('/ebook');
  await page.getByRole('button', { name: 'Make the e-book' }).click();

  const downloading = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Save e-book' }).click();
  const download = await downloading;
  expect(download.suggestedFilename()).toMatch(/^Daily Office - .+\.epub$/);

  const file = testInfo.outputPath('book.epub');
  await download.saveAs(file);
  const bytes = new Uint8Array(await readFile(file));
  const files = unzipSync(bytes);
  expect(strFromU8(files.mimetype)).toBe('application/epub+zip');

  expect(Object.keys(files)).toEqual(
    expect.arrayContaining([
      'OEBPS/fonts/JunicodeLombardic.ttf',
      'OEBPS/fonts/ShawWoodcut.ttf',
      'OEBPS/images/picture-1.jpg',
      'OEBPS/text/occasional-prayers.xhtml',
    ])
  );

  // Psalm 134 opens with its painted initial.
  const psalms = Object.entries(files).find(([, content]) =>
    strFromU8(content).includes('class="pictured pictured-verses"')
  );
  const initial = strFromU8(psalms[1]).match(/src="\.\.\/([^"]+)" alt="E"/);
  expect(Object.keys(files)).toContain(`OEBPS/${initial[1]}`);
  expect(strFromU8(psalms[1])).toContain('class="argumentum"');

  // Every file is in the manifest, and every manifest entry is in the book.
  const opf = strFromU8(files['OEBPS/content.opf']);
  const listed = [...opf.matchAll(/<item\b[^>]*\shref="([^"]+)"/g)].map(
    (match) => `OEBPS/${match[1]}`
  );
  const packaged = Object.keys(files).filter(
    (name) => name.startsWith('OEBPS/') && name !== 'OEBPS/content.opf'
  );
  expect(listed.sort()).toEqual(packaged.sort());

  // The browser itself reads each page as XML, and draws the cover.
  const pages = Object.entries(files)
    .filter(([name]) => /\.(xhtml|opf|ncx)$/.test(name))
    .map(([name, content]) => [name, strFromU8(content)]);
  const malformed = await page.evaluate(
    (documents) =>
      documents
        .filter(([, xml]) =>
          new DOMParser()
            .parseFromString(xml, 'application/xml')
            .querySelector('parsererror')
        )
        .map(([name]) => name),
    pages
  );
  expect(malformed).toEqual([]);
  const cover = Buffer.from(files['OEBPS/cover.jpg']).toString('base64');
  const size = await page.evaluate(async (data) => {
    const image = new Image();
    image.src = `data:image/jpeg;base64,${data}`;
    await image.decode();
    return [image.naturalWidth, image.naturalHeight];
  }, cover);
  expect(size).toEqual([1600, 2560]);

  // Without the validator the rest still counts, except in CI, which must
  // have it.
  if (!process.env.CI && !existsSync(EPUBCHECK_JAR)) {
    testInfo.annotations.push({
      type: 'EPUBCheck not run',
      description: `${EPUBCHECK_JAR} not found`,
    });
    return;
  }
  const result = await promisify(execFile)('java', [
    '-jar',
    EPUBCHECK_JAR,
    '--failonwarnings',
    file,
  ]).catch((error) => error);
  expect(result.code || 0, `${result.stdout}${result.stderr}`).toBe(0);
});
