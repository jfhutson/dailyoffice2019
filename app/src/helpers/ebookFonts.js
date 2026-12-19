/*
  E-book reading face
  ===================
  The book is set in the typeface the reader chose under Display, as far as
  the e-reader allows: the face is embedded in the EPUB, and the CSS names it
  first, with the app's own fallbacks after it.

  Kindle (Send to Kindle) drops WOFF fonts and takes TrueType, but the app's
  faces come from Fontsource as WOFF 2 and WOFF. A WOFF file is an sfnt
  (TrueType or OpenType) font whose tables are each zlib-compressed, so the
  book unpacks the WOFF back into a plain .ttf/.otf here, with fflate.

  Only the Latin subset of each face is embedded (as in the app's own
  @font-face rules, a face is split by script); e-readers draw any other
  character in their own fonts. Regular, italic and bold (the people's
  parts) are embedded, and bold italic where the face has it.

  Each face, and the precedent the app gives for it (see styles/fonts.css):
    caslon       Libre Caslon Text (SIL Open Font License) in place of Adobe
                 Caslon Pro, the app's face, which is licensed for the web
                 and not for redistribution in a file. A device that has
                 Adobe Caslon Pro installed uses it.
    garamond     EB Garamond (OFL).
    baskerville  Libre Baskerville (OFL).
    blackletter  Grenze Gotisch (OFL), with red upright rubrics, as in the
                 app's black-letter mode.
    sans         Source Sans 3 (OFL), after Gill Sans where the device has it.
    legible      Atkinson Hyperlegible Next (OFL).
*/
import { unzlibSync } from 'fflate';

import caslon400 from '@fontsource/libre-caslon-text/files/libre-caslon-text-latin-400-normal.woff?url';
import caslon400i from '@fontsource/libre-caslon-text/files/libre-caslon-text-latin-400-italic.woff?url';
import caslon700 from '@fontsource/libre-caslon-text/files/libre-caslon-text-latin-700-normal.woff?url';
import garamond400 from '@fontsource/eb-garamond/files/eb-garamond-latin-400-normal.woff?url';
import garamond400i from '@fontsource/eb-garamond/files/eb-garamond-latin-400-italic.woff?url';
import garamond700 from '@fontsource/eb-garamond/files/eb-garamond-latin-700-normal.woff?url';
import garamond700i from '@fontsource/eb-garamond/files/eb-garamond-latin-700-italic.woff?url';
import baskerville400 from '@fontsource/libre-baskerville/files/libre-baskerville-latin-400-normal.woff?url';
import baskerville400i from '@fontsource/libre-baskerville/files/libre-baskerville-latin-400-italic.woff?url';
import baskerville700 from '@fontsource/libre-baskerville/files/libre-baskerville-latin-700-normal.woff?url';
import baskerville700i from '@fontsource/libre-baskerville/files/libre-baskerville-latin-700-italic.woff?url';
import gotisch400 from '@fontsource/grenze-gotisch/files/grenze-gotisch-latin-400-normal.woff?url';
import gotisch700 from '@fontsource/grenze-gotisch/files/grenze-gotisch-latin-700-normal.woff?url';
import sans400 from '@fontsource/source-sans-3/files/source-sans-3-latin-400-normal.woff?url';
import sans400i from '@fontsource/source-sans-3/files/source-sans-3-latin-400-italic.woff?url';
import sans700 from '@fontsource/source-sans-3/files/source-sans-3-latin-700-normal.woff?url';
import sans700i from '@fontsource/source-sans-3/files/source-sans-3-latin-700-italic.woff?url';
import legible400 from '@fontsource/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-400-normal.woff?url';
import legible400i from '@fontsource/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-400-italic.woff?url';
import legible700 from '@fontsource/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-700-normal.woff?url';
import legible700i from '@fontsource/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-700-italic.woff?url';

const OFL = 'SIL Open Font License 1.1 (https://openfontlicense.org)';

const variants = (r, i, b, bi) =>
  [
    { weight: 400, style: 'normal', url: r },
    { weight: 400, style: 'italic', url: i },
    { weight: 700, style: 'normal', url: b },
    { weight: 700, style: 'italic', url: bi },
  ].filter((v) => v.url);

export const EBOOK_FACES = {
  caslon: {
    family: 'Libre Caslon Text',
    credit: `Libre Caslon Text by Pablo Impallari and Rodrigo Fuenzalida, ${OFL}`,
    stack: "'Adobe Caslon Pro', 'Libre Caslon Text', Georgia, serif",
    variants: variants(caslon400, caslon400i, caslon700),
  },
  garamond: {
    family: 'EB Garamond',
    credit: `EB Garamond by Georg Duffner and Octavio Pardo, ${OFL}`,
    stack: "'EB Garamond', Garamond, Georgia, serif",
    variants: variants(garamond400, garamond400i, garamond700, garamond700i),
  },
  baskerville: {
    family: 'Libre Baskerville',
    credit: `Libre Baskerville by Pablo Impallari, ${OFL}`,
    stack: "'Libre Baskerville', Baskerville, Georgia, serif",
    variants: variants(
      baskerville400,
      baskerville400i,
      baskerville700,
      baskerville700i
    ),
  },
  blackletter: {
    family: 'Grenze Gotisch',
    credit: `Grenze Gotisch by Omnibus-Type, ${OFL}`,
    stack: "'Grenze Gotisch', Georgia, serif",
    variants: variants(gotisch400, null, gotisch700),
    // As in the app's black-letter mode, which has no italic: rubrics red
    // and upright.
    css: 'p.rubric, p.rubric em { font-style: normal; color: #a3201d; }\n',
  },
  sans: {
    family: 'Source Sans 3',
    credit: `Source Sans 3 by Paul D. Hunt (Adobe), ${OFL}`,
    stack: "'Gill Sans', 'Gill Sans MT', 'Source Sans 3', sans-serif",
    variants: variants(sans400, sans400i, sans700, sans700i),
  },
  legible: {
    family: 'Atkinson Hyperlegible Next',
    credit: `Atkinson Hyperlegible Next by the Braille Institute of America, ${OFL}`,
    stack: "'Atkinson Hyperlegible Next', sans-serif",
    variants: variants(legible400, legible400i, legible700, legible700i),
  },
};

/*
  Unpack a WOFF (version 1) file into the sfnt font it holds, as a TrueType
  or OpenType file's bytes. Returns null if the bytes aren't WOFF.
*/
export function woffToSfnt(woff) {
  const bytes = woff instanceof Uint8Array ? woff : new Uint8Array(woff);
  if (bytes.length < 44) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.getUint32(0) !== 0x774f4646 /* 'wOFF' */) return null;
  const flavor = view.getUint32(4);
  const numTables = view.getUint16(12);
  const tables = [];
  for (let i = 0; i < numTables; i++) {
    const at = 44 + i * 20;
    const offset = view.getUint32(at + 4);
    const compLength = view.getUint32(at + 8);
    const origLength = view.getUint32(at + 12);
    const stored = bytes.subarray(offset, offset + compLength);
    const data = compLength < origLength ? unzlibSync(stored) : stored;
    if (data.length !== origLength) return null;
    tables.push({
      tag: view.getUint32(at),
      checksum: view.getUint32(at + 16),
      data,
    });
  }
  // WOFF lists its tables in tag order, as an sfnt's directory must be.
  const padded = (n) => (n + 3) & ~3;
  const headerSize = 12 + numTables * 16;
  const size = tables.reduce((sum, t) => sum + padded(t.data.length), 0);
  const out = new Uint8Array(headerSize + size);
  const outView = new DataView(out.buffer);
  const log2 = Math.floor(Math.log2(numTables));
  const searchRange = 2 ** log2 * 16;
  outView.setUint32(0, flavor);
  outView.setUint16(4, numTables);
  outView.setUint16(6, searchRange);
  outView.setUint16(8, log2);
  outView.setUint16(10, numTables * 16 - searchRange);
  let offset = headerSize;
  tables.forEach((table, i) => {
    const at = 12 + i * 16;
    outView.setUint32(at, table.tag);
    outView.setUint32(at + 4, table.checksum);
    outView.setUint32(at + 8, offset);
    outView.setUint32(at + 12, table.data.length);
    out.set(table.data, offset);
    offset += padded(table.data.length);
  });
  return out;
}

/*
  The reader's face, ready for buildEpub: { family, stack, credit, css,
  fonts: [{ href, weight, style, bytes, mediaType }] }. Fonts that don't load
  are left out (the book then names the face for devices that have it), and
  an unknown face gives null: the e-reader's own.
*/
export async function loadReadingFace(value, fetch = window.fetch) {
  const face = EBOOK_FACES[value];
  if (!face) return null;
  const fonts = await Promise.all(
    face.variants.map(async ({ weight, style, url }) => {
      try {
        const response = await fetch(url);
        if (!response.ok) return null;
        const sfnt = woffToSfnt(await response.arrayBuffer());
        if (!sfnt) return null;
        // 'OTTO' is OpenType with PostScript outlines; anything else TrueType.
        const otf = new DataView(sfnt.buffer).getUint32(0) === 0x4f54544f;
        return {
          href: `fonts/reading-${weight}-${style}.${otf ? 'otf' : 'ttf'}`,
          mediaType: otf ? 'font/otf' : 'font/ttf',
          weight,
          style,
          bytes: sfnt,
        };
      } catch {
        return null;
      }
    })
  );
  return {
    family: face.family,
    stack: face.stack,
    credit: face.credit,
    css: face.css || '',
    fonts: fonts.filter(Boolean),
  };
}

/* The style sheet's rules for the reading face. */
export function readingFaceCss(face) {
  if (!face) return '';
  const fontFaces = face.fonts.map(
    (font) =>
      `@font-face { font-family: '${face.family}'; font-weight: ${font.weight}; font-style: ${font.style}; ` +
      `src: url(${font.href}) format('${font.mediaType === 'font/otf' ? 'opentype' : 'truetype'}'); }\n`
  );
  return (
    (face.fonts.length ? `/* ${face.credit}. */\n` : '') +
    fontFaces.join('') +
    `body, p.versicle span.who { font-family: ${face.stack}; }\n` +
    face.css
  );
}
