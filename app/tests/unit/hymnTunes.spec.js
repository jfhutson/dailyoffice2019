// @vitest-environment jsdom

import { mount } from '@vue/test-utils';
import abcjs from 'abcjs';
import { describe, expect, it } from 'vitest';

import HymnTune from '@/components/HymnTune.vue';
import OfficeHymn from '@/components/OfficeHymn.vue';
import { HYMN_TUNES, TUNES_FOR_HYMNS } from '@/data/hymnTunes';
import { OFFICE_HYMNS } from '@/data/officeHymns';
import {
  hymnTuneFor,
  notesPerSyllable,
  syllablesOf,
  tuneAbc,
  tuneTimeline,
} from '@/helpers/hymnTunes';

const numbers = Object.keys(TUNES_FOR_HYMNS);
const read = (tune) => abcjs.parseOnly(tuneAbc(tune))[0];
const tuneWithWords = (id) =>
  hymnTuneFor(numbers.find((n) => TUNES_FOR_HYMNS[n].tune === id));

describe('the words under the notes', () => {
  it.each(numbers)('are the first verse of hymn %s', (number) => {
    const { words } = TUNES_FOR_HYMNS[number];
    expect(
      words.map((line) => line.replace(/-/g, '').replace(/=/g, '-'))
    ).toEqual(OFFICE_HYMNS[number].verses[0]);
  });

  it.each(numbers)('have a note for every syllable of hymn %s', (number) => {
    const { lines, words } = hymnTuneFor(number);
    expect(lines.map((line) => notesPerSyllable(line).length)).toEqual(
      words.map((line) => syllablesOf(line).length)
    );
  });

  it('pass over the later notes of a slur and keep real hyphens', () => {
    const abc = tuneAbc(hymnTuneFor(56));
    expect(abc).toContain('w:E- ter- * nal~ Glo- ry~ of~ * the~ sky,~');
    expect(abc).toContain("The~ Fa- * ther's~ * sole\\- be- got- ten~ One,~");
  });
});

describe('the tunes', () => {
  it.each(Object.keys(HYMN_TUNES))('%s has full bars', (id) => {
    const tune = tuneWithWords(id);
    const [beats] = tune.meter.split('/').map(Number);
    const length = (bar) =>
      [
        ...bar.replace(/![^!]*!/g, '').matchAll(/[A-Ga-g](\d+)?(\/(\d+)?)?/g),
      ].reduce(
        (sum, [, top, slash, bottom]) =>
          sum + Number(top || 1) / (slash ? Number(bottom || 2) : 1),
        0
      );
    // Only the bar lines inside a line divide bars: a line may end mid-bar.
    const bars = tune.lines.map((line) => line.split('|').map(length));
    bars.forEach((line, i) => {
      line
        .slice(1, -1)
        .forEach((bar) => expect(bar, `line ${i + 1}`).toBe(beats));
      if (!i) return;
      const across = bars[i - 1].at(-1) + line[0];
      expect(across % beats, `into line ${i + 1}`).toBe(0);
    });
  });

  it.each(Object.keys(HYMN_TUNES))('%s is read without warnings', (id) => {
    expect(read(tuneWithWords(id)).warnings).toBeUndefined();
  });

  // The pitches as printed, to catch a slip in the notation (C4 = 60).
  it.each([
    ['alfreton', '67 71 72 69 71 67 69 66', '69 71 72 74 67 67 66 67'],
    ['illsley', '65 65 60 65 67 69 70 69 67 65', '67 69 67 65 72 67 69 67 65'],
    ['teLucis', '70 72 67 68 67 65 65 63', '65 67 68 70 67 65 65 63'],
    [
      'wareham',
      '69 69 68 66 64 69 71 69 68 69',
      '71 73 74 73 71 69 68 69 71 69 68 69',
    ],
  ])('%s has its first and last lines at pitch', (id, first, last) => {
    const { notes } = tuneTimeline(read(tuneWithWords(id)).setUpAudio(), 60);
    const midi = notes.map((note) => note.midi).join(' ');
    expect(midi.startsWith(`${first} `)).toBe(true);
    expect(midi.endsWith(` ${last}`)).toBe(true);
  });

  it('play at the metronome mark of the book', () => {
    // Illsley: 32 half notes at 56 a minute, a half note first.
    const tune = tuneWithWords('illsley');
    const timeline = tuneTimeline(read(tune).setUpAudio(), tune.tempo);
    expect(timeline.syllables[0]).toEqual({ index: 0, start: 0, end: 60 / 56 });
    expect(timeline.duration).toBeCloseTo((32 * 60) / 56);
  });
});

describe('a hymn', () => {
  const show = (number) =>
    mount(OfficeHymn, {
      props: { hymn: { number, ...OFFICE_HYMNS[number] } },
      global: { stubs: { UiButton: true } },
    });

  it('has its tune before the verses, where there is one', () => {
    const wrapper = show(264);
    const tune = wrapper.findComponent(HymnTune);
    expect(tune.text()).toContain('Te lucis ante terminum');
    expect(wrapper.findAll('.office-hymn__verse')).toHaveLength(3);
  });

  it('is words alone where there is no tune yet', () => {
    expect(show(1).findComponent(HymnTune).exists()).toBe(false);
    expect(hymnTuneFor(1)).toBeNull();
  });
});
