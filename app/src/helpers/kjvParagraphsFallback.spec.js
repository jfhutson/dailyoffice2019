// TEST SITE ONLY (see kjvParagraphsFallback.js).
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  addParagraphs,
  esvParagraphStarts,
  needsParagraphs,
  startChapter,
  withKjvParagraphs,
} from '@/helpers/kjvParagraphsFallback';

// The passage API's "av" HTML for II Esdras 2:48-3:13, shortened.
const AV =
  '<p><sup class="ww vnumVis">48&nbsp;</sup>Then the angel said unto me, Go thy way.' +
  '<br/><span class="cc vnumVis">3</span>In the thirtieth year after the ruin of the city: ' +
  '<sup>2&nbsp;</sup>For I saw the desolation of Sion. ' +
  '<sup>11&nbsp;</sup>Nevertheless one of them thou leftest, namely, Noah. ' +
  '<sup>12&nbsp;</sup>And it happened, that when they began to multiply. ' +
  '<sup>13&nbsp;</sup>Now when they lived so wickedly before thee.</p>';

const ESV =
  '<h3 class="passage-heading">Heading</h3>' +
  '<p>\n<sup class="verse-num">48</sup> Then the angel said.</p>' +
  '<p>\n<sup class="verse-num">1</sup> In the thirtieth year,\n<sup class="verse-num">2</sup> because.</p>' +
  '<p>\n<sup class="verse-num">12</sup> When those who lived.\n<sup class="verse-num">13</sup> And.</p>';

describe('KJV paragraphs from the ESV', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('reads the chapter a citation begins with', () => {
    expect(startChapter('II Esdras 2:48-3:36')).toBe(2);
    expect(startChapter('Judith 14')).toBe(14);
    expect(startChapter('Prologue')).toBe(null);
  });

  it('finds the verse beginning each ESV paragraph', () => {
    expect([...esvParagraphStarts(ESV, 2)]).toEqual(['2:48', '3:1', '3:12']);
  });

  it('counts poetry as one paragraph and leaves out one begun within a verse', () => {
    const poetry =
      '<div class="block-indent"><div class="poetry">' +
      '<sup class="verse-num">1</sup> <span class="line">All wisdom</span><br/>' +
      '<sup class="verse-num">2</sup> <span class="line">The sand</span><br/>' +
      '</div></div><p>"Go now.<sup class="verse-num">3</sup> And.</p>';
    expect([...esvParagraphStarts(poetry, 1)]).toEqual(['1:1']);
  });

  it('breaks the KJV where the ESV does', () => {
    const html = addParagraphs(AV, new Set(['2:48', '3:1', '3:12']), [2]);
    expect(html.match(/<p/g)).toHaveLength(3);
    expect(html).toContain(
      'Go thy way.</p><p class="paragraph-break"><span class="cc vnumVis">3</span>'
    );
    expect(html).toContain(
      'Noah. </p><p class="paragraph-break"><sup>12&nbsp;</sup>'
    );
    expect(html).not.toContain('<br/>');
    expect(needsParagraphs(html)).toBe(false);
  });

  it('follows chapters across passages joined together', () => {
    const two =
      '<p><sup class="ww vnumVis">1&nbsp;</sup>One. <sup>2&nbsp;</sup>Two.</p> ' +
      '<p><sup class="ww vnumVis">18&nbsp;</sup>Eighteen. <sup>19&nbsp;</sup>Nineteen.</p>';
    const html = addParagraphs(two, new Set(['1:2', '5:19']), [1, 1]);
    expect(html.match(/paragraph-break/g)).toHaveLength(1);
  });

  it('breaks the readings in an office read in the KJV', async () => {
    const fetch = vi.fn(async () => ({
      ok: true,
      json: async () => ({ html: ESV }),
    }));
    vi.stubGlobal('fetch', fetch);
    const modules = [
      { name: 'Opening', lines: [{ line_type: 'html', content: '<p>x</p>' }] },
      {
        name: 'The Reading',
        lines: [
          { line_type: 'heading', content: 'The Reading' },
          { line_type: 'subheading', content: 'II Esdras 2:48-3:13' },
          { line_type: 'html', content: AV },
        ],
      },
    ];
    const settings = { bible_translation: 'kjv' };
    const result = await withKjvParagraphs(modules, {
      settings,
      apiUrl: 'https://api.example/',
    });
    expect(fetch).toHaveBeenCalledWith(
      'https://api.example/api/v1/bible/II%20Esdras%202%3A48-3%3A13/esv_xml'
    );
    expect(result[0]).toBe(modules[0]);
    expect(result[1].lines[2].content.match(/paragraph-break/g)).toHaveLength(
      2
    );
    expect(modules[1].lines[2].content).toBe(AV);
    // Nothing to do in another translation, or once the server breaks the text.
    expect(
      await withKjvParagraphs(modules, {
        settings: { bible_translation: 'esv' },
      })
    ).toBe(null);
    expect(await withKjvParagraphs(result, { settings, apiUrl: '' })).toBe(
      null
    );
  });
});
