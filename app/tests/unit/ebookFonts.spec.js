import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { strFromU8, unzipSync } from 'fflate';
import { describe, expect, it } from 'vitest';
import { buildEpub } from '@/helpers/ebook';
import {
  EBOOK_FACES,
  loadReadingFace,
  readingFaceCss,
  woffToSfnt,
} from '@/helpers/ebookFonts';
import { READING_FONTS } from '@/helpers/displayPreferences';

const FILES = resolve(__dirname, '../../node_modules/@fontsource');

function fontsource(path) {
  return new Uint8Array(readFileSync(resolve(FILES, path)));
}

// An sfnt table's checksum: the sum of its big-endian 32-bit words.
function checksum(bytes, offset, length) {
  const padded = new Uint8Array((length + 3) & ~3);
  padded.set(bytes.subarray(offset, offset + length));
  const view = new DataView(padded.buffer);
  let sum = 0;
  for (let i = 0; i < padded.length; i += 4) {
    sum = (sum + view.getUint32(i)) >>> 0;
  }
  return sum;
}

function tables(sfnt) {
  const view = new DataView(sfnt.buffer, sfnt.byteOffset);
  return Array.from({ length: view.getUint16(4) }, (_, i) => {
    const at = 12 + i * 16;
    return {
      tag: String.fromCharCode(...sfnt.subarray(at, at + 4)),
      checksum: view.getUint32(at + 4),
      offset: view.getUint32(at + 8),
      length: view.getUint32(at + 12),
    };
  });
}

// Serves the fonts' URLs (as Vite gives them in tests) from node_modules.
async function fakeFetch(url) {
  const path = decodeURIComponent(url)
    .replace(/^\/@fs\//, '')
    .replace(/^.*node_modules\/@fontsource\//, '');
  try {
    const bytes = fontsource(path);
    return { ok: true, arrayBuffer: async () => bytes.buffer };
  } catch {
    return { ok: false };
  }
}

describe('woffToSfnt', () => {
  it('unpacks a WOFF into a TrueType font with intact tables', () => {
    const sfnt = woffToSfnt(
      fontsource('eb-garamond/files/eb-garamond-latin-400-normal.woff')
    );
    const view = new DataView(sfnt.buffer);
    expect(view.getUint32(0)).toBe(0x00010000);
    const list = tables(sfnt);
    expect(list.map((t) => t.tag)).toEqual(
      expect.arrayContaining(['cmap', 'glyf', 'head', 'loca', 'name'])
    );
    for (const table of list) {
      expect(table.offset % 4).toBe(0);
      expect(table.offset + table.length).toBeLessThanOrEqual(sfnt.length);
      // head's checksum is taken with its checksumAdjustment zeroed.
      if (table.tag !== 'head') {
        expect(checksum(sfnt, table.offset, table.length)).toBe(table.checksum);
      }
    }
  });

  it('refuses what is not WOFF', () => {
    expect(woffToSfnt(new Uint8Array(64))).toBeNull();
    expect(woffToSfnt(new Uint8Array([1, 2, 3]))).toBeNull();
  });
});

describe('the e-book reading face', () => {
  it('has a face for every typeface in Display', () => {
    for (const font of READING_FONTS) {
      expect(EBOOK_FACES[font.value]).toBeDefined();
      expect(EBOOK_FACES[font.value].variants.length).toBeGreaterThan(1);
    }
  });

  it('loads every face as TrueType', async () => {
    for (const value of Object.keys(EBOOK_FACES)) {
      const face = await loadReadingFace(value, fakeFetch);
      expect(face.fonts.length).toBe(EBOOK_FACES[value].variants.length);
      for (const font of face.fonts) {
        expect(font.href).toMatch(/^fonts\/reading-\d00-(normal|italic)\.ttf$/);
        expect(font.mediaType).toBe('font/ttf');
      }
    }
  });

  it('gives nothing for an unknown face, and names the face if its files fail', async () => {
    expect(await loadReadingFace('comic', fakeFetch)).toBeNull();
    const face = await loadReadingFace('garamond', async () => ({
      ok: false,
    }));
    expect(face.fonts).toEqual([]);
    const css = readingFaceCss(face);
    expect(css).not.toContain('@font-face');
    expect(css).toContain("font-family: 'EB Garamond', Garamond");
  });

  it('embeds the face in the book and sets the text in it', async () => {
    const face = await loadReadingFace('baskerville', fakeFetch);
    const page = {
      id: 1,
      href: 'text/p1.xhtml',
      xhtml: '<html/>',
      date: new Date(2026, 11, 21),
      label: 'Morning Prayer',
    };
    const files = unzipSync(
      buildEpub({
        title: 'T',
        offices: ['Morning Prayer'],
        pages: [page],
        readingFace: face,
      })
    );
    const css = strFromU8(files['OEBPS/style.css']);
    const opf = strFromU8(files['OEBPS/content.opf']);
    for (const font of face.fonts) {
      expect(files[`OEBPS/${font.href}`]).toEqual(font.bytes);
      expect(opf).toContain(`href="${font.href}" media-type="font/ttf"`);
      expect(css).toContain(
        `font-weight: ${font.weight}; font-style: ${font.style}; src: url(${font.href}) format('truetype')`
      );
    }
    expect(css).toContain(
      "body, p.versicle span.who { font-family: 'Libre Baskerville', Baskerville"
    );
    // After the base style sheet's own font-family, so it wins.
    expect(css.lastIndexOf('font-family: serif')).toBeLessThan(
      css.indexOf("font-family: 'Libre Baskerville'")
    );
  });

  it('sets all that is not said in red with red rubrics, after the face', () => {
    const style = (redRubrics) =>
      strFromU8(
        unzipSync(
          buildEpub({
            title: 'T',
            offices: [],
            pages: [],
            readingFace: { ...EBOOK_FACES.blackletter, fonts: [] },
            redRubrics,
          })
        )['OEBPS/style.css']
      );
    expect(style(true)).toMatch(
      /Grenze Gotisch'[^]*p\.rubric em[^}]*font-style: normal[^]*h2, h3, h4, p\.citation[^}]*color: #a3201d/
    );
    expect(style(false)).not.toContain('Red rubrics');
  });
});
