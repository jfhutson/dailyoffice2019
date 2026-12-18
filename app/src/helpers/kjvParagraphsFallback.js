/*
  TEST SITE ONLY. Paragraphs for the King James Version readings taken from
  Oremus (the Apocrypha), as the server's bible/paragraphs.py makes them on the
  kjv-paragraphs branch. Bible Gateway's KJV has no Apocrypha, so the server,
  and the 1979 lectionary stand-in, fall back to Oremus ("av"), which has no
  paragraphs: a whole chapter reads as one block. Here the text is broken into
  paragraphs where the ESV, whose files cover every book, begins one.

  The server marks the paragraphs it begins with class "paragraph-break", so
  this does nothing once the API sends text already broken.
*/
import { citationParts } from './lectionary1979Fallback';

const PARAGRAPH_CLASS = 'paragraph-break';
const PARAGRAPH = `</p><p class="${PARAGRAPH_CLASS}">`;
// A chapter's first verse carries the chapter number; every other verse a <sup>.
const AV_VERSE =
  '<span class="cc vnumVis">(\\d+)</span>|<sup(?: class="[^"]*")?>(\\d+)(?:&nbsp;|\\u00a0|\\s)*</sup>';
const LINE_BREAK_BEFORE = /<br\s*\/?>\s*$/;

// The chapter "II Esdras 2:48-3:36" or "Judith 14" begins with.
export function startChapter(passage) {
  const match = String(passage)
    .trim()
    .match(/^.*?[A-Za-z]\s+(\d+)/);
  return match ? Number(match[1]) : null;
}

/*
  The verses, as "chapter:verse", that begin a paragraph or a passage of poetry
  in the ESV's HTML for a passage beginning in firstChapter. A paragraph that
  begins within a verse is left out.
*/
export function esvParagraphStarts(esvHtml, firstChapter) {
  const doc = new window.DOMParser().parseFromString(
    `<div>${esvHtml}</div>`,
    'text/html'
  );
  const starts = new Set();
  const seen = new Set();
  let chapter = firstChapter;
  let lastVerse = 0;
  for (const sup of doc.querySelectorAll('sup.verse-num')) {
    const number = sup.textContent.trim().match(/^\d+/);
    if (!number) continue;
    const verse = Number(number[0]);
    if (verse <= lastVerse) chapter += 1;
    lastVerse = verse;
    const block = sup.closest('p, div.poetry');
    if (!block || seen.has(block)) continue;
    seen.add(block);
    if (!textBefore(block, sup)) starts.add(`${chapter}:${verse}`);
  }
  return starts;
}

function textBefore(block, sup) {
  const walker = block.ownerDocument.createTreeWalker(block);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node === sup) return false;
    if (node.nodeType === 3 && node.textContent.trim()) return true;
  }
  return false;
}

/*
  The Oremus text with a paragraph begun before each verse in starts. The text
  may join several passages, each in its own <p>, beginning in the given
  chapters in order.
*/
export function addParagraphs(avHtml, starts, chapters) {
  const tokens = [
    ...avHtml.matchAll(new RegExp(`<p\\b[^>]*>|${AV_VERSE}`, 'g')),
  ];
  const opensPassage = (token) =>
    token[0].startsWith('<p') && !token[0].includes(PARAGRAPH_CLASS);

  // Each <p> that holds a verse, other than one begun here, starts a passage.
  let passages = 0;
  let pending = false;
  for (const token of tokens) {
    if (token[0].startsWith('<p')) pending = opensPassage(token);
    else if (pending) {
      passages += 1;
      pending = false;
    }
  }
  const byPassage = passages === chapters.length;

  let out = '';
  let position = 0;
  let passage = -1;
  let chapter = chapters.length ? chapters[0] : null;
  let first = true;
  pending = false;
  for (const token of tokens) {
    if (token[0].startsWith('<p')) {
      pending = opensPassage(token);
      continue;
    }
    if (pending) {
      passage += 1;
      if (byPassage) chapter = chapters[passage];
      first = true;
      pending = false;
    }
    let verse;
    if (token[1]) {
      chapter = Number(token[1]);
      verse = 1;
    } else {
      verse = Number(token[2]);
    }
    if (!first && chapter !== null && starts.has(`${chapter}:${verse}`)) {
      out +=
        avHtml.slice(position, token.index).replace(LINE_BREAK_BEFORE, '') +
        PARAGRAPH;
      position = token.index;
    }
    first = false;
  }
  return out + avHtml.slice(position);
}

// Oremus text not yet broken into paragraphs.
export function needsParagraphs(html) {
  const text = String(html || '');
  return text.includes('vnumVis') && !text.includes(PARAGRAPH_CLASS);
}

const esvCache = new Map();
function fetchEsv(apiUrl, passage) {
  if (!esvCache.has(passage)) {
    const request = window
      .fetch(`${apiUrl}api/v1/bible/${encodeURIComponent(passage)}/esv_xml`)
      .then(async (response) => {
        if (!response.ok) throw new Error(`esv_xml ${response.status}`);
        const json = await response.json();
        if (!json.html?.trim()) throw new Error('esv_xml: no text');
        return json.html;
      });
    request.catch(() => esvCache.delete(passage));
    esvCache.set(passage, request);
  }
  return esvCache.get(passage);
}

/*
  The Oremus text of a reading, broken where the ESV begins a paragraph, or the
  text as it was if it needs none or the ESV cannot be had.
*/
export async function withEsvParagraphs(avHtml, citation, apiUrl) {
  if (!needsParagraphs(avHtml)) return avHtml;
  try {
    const passages = citationParts(citation);
    const chapters = passages.map(startChapter);
    if (chapters.some((c) => c === null)) return avHtml;
    const esv = await Promise.all(passages.map((p) => fetchEsv(apiUrl, p)));
    const starts = new Set();
    esv.forEach((html, i) =>
      esvParagraphStarts(html, chapters[i]).forEach((s) => starts.add(s))
    );
    return addParagraphs(avHtml, starts, chapters);
  } catch {
    return avHtml;
  }
}

const CITATION = /^.*?[A-Za-z]\s+\d+(?::\d+)?/;

/*
  The office's modules with the KJV readings from Oremus broken into
  paragraphs, or null when nothing changes. A reading's citation is the
  subheading before its text.
*/
export async function withKjvParagraphs(modules, { settings, apiUrl }) {
  if (!Array.isArray(modules)) return null;
  if (String(settings?.bible_translation || '').toLowerCase() !== 'kjv')
    return null;
  let changed = false;
  const result = await Promise.all(
    modules.map(async (module) => {
      if (!module.lines?.some((l) => needsParagraphs(l.content))) return module;
      let citation = null;
      const lines = await Promise.all(
        module.lines.map((l) => {
          if (l.line_type === 'subheading' && CITATION.test(l.content || ''))
            citation = l.content;
          if (
            l.line_type !== 'html' ||
            !citation ||
            !needsParagraphs(l.content)
          )
            return l;
          const forThis = citation;
          return withEsvParagraphs(l.content, forThis, apiUrl).then(
            (content) => {
              if (content === l.content) return l;
              changed = true;
              return { ...l, content };
            }
          );
        })
      );
      return { ...module, lines };
    })
  );
  return changed ? result : null;
}
