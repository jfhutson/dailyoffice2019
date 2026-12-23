// @vitest-environment jsdom

import { mount } from '@vue/test-utils';
import abcjs from 'abcjs';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import HymnTune from '@/components/HymnTune.vue';
import OfficeHymn from '@/components/OfficeHymn.vue';
import { HYMN_TUNES, TUNES_FOR_HYMNS } from '@/data/hymnTunes';
import { OFFICE_HYMNS } from '@/data/officeHymns';
import { SAINTS_DAY_HYMNS } from '@/data/saintsDayHymns';
import {
  heardNotes,
  hymnTuneFor,
  notesPerSyllable,
  syllablesOf,
  tuneAbc,
  tunePageUrl,
  tuneTimeline,
} from '@/helpers/hymnTunes';
import { officeHymnFor, setHymnMusic } from '@/helpers/officeHymns';

// 124 is only sung from verse 4, which has its own melody.
const numbers = Object.keys(TUNES_FOR_HYMNS).filter((n) => n !== '124');
const read = (tune) => abcjs.parseOnly(tuneAbc(tune))[0];
const tuneWithWords = (id) =>
  id === 'solemnisHaecPart2'
    ? hymnTuneFor(124, 4)
    : hymnTuneFor(numbers.find((n) => TUNES_FOR_HYMNS[n].tune === id));

describe('the words under the notes', () => {
  it('are there for every office hymn', () => {
    expect(Object.keys(TUNES_FOR_HYMNS)).toEqual(Object.keys(OFFICE_HYMNS));
  });

  const asPrinted = (words) =>
    words.map((line) =>
      line.replace(/-/g, '').replace(/=/g, '-').replace(/~/g, ' ')
    );

  it.each(numbers)('are the first verse of hymn %s', (number) => {
    const { words } = TUNES_FOR_HYMNS[number];
    const verse = [...OFFICE_HYMNS[number].verses[0]];
    // The tune of 22, a sequence, goes on through its second verse.
    if (number === '22') verse.push(...OFFICE_HYMNS[number].verses[1]);
    // The tune of 160 repeats the last line.
    if (number === '160') verse[3] = `Light never waning, ${verse[3]}`;
    expect(asPrinted(words)).toEqual(verse);
  });

  it('are the first verse sung, where only part of a hymn is used', () => {
    const inPart = SAINTS_DAY_HYMNS.flatMap((day) => [
      ...Object.values(day),
      ...Object.values(day.eastertide || {}),
    ]).filter((hymn) => hymn.verses);
    expect(inPart.length).toBeGreaterThan(0);
    for (const { number, verses } of inPart) {
      const { lines, words } = hymnTuneFor(number, verses[0]);
      expect(asPrinted(words)).toEqual(
        OFFICE_HYMNS[number].verses[verses[0] - 1]
      );
      expect(lines.map((line) => notesPerSyllable(line).length)).toEqual(
        words.map((line) => syllablesOf(line).length)
      );
    }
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
  // The book has no bars in Verbum supernum, only guides for the eye.
  const measured = Object.keys(HYMN_TUNES).filter(
    (id) => HYMN_TUNES[id].meter !== 'none'
  );
  it.each(measured)('%s has full bars', (id) => {
    const tune = tuneWithWords(id);
    const halves = (meter) => {
      const [beats, unit] = meter.split('/').map(Number);
      return (beats * 2) / unit;
    };
    let full = halves(tune.meter);
    // The length of a bar in half notes, and of a full bar in its time.
    const read = (bar) => {
      const change = bar.match(/\[M:([^\]]*)\]/);
      if (change) full = halves(change[1]);
      const notes = bar
        .replace(/![^!]*!|\[[^\]]*\]/g, '')
        .matchAll(/(\(3:2:2)?[_^=]?([A-Ga-g])(\d+)?(\/(\d+)?)?/g);
      let inTriplet = 0;
      let length = 0;
      for (const [, triplet, , top, slash, bottom] of notes) {
        if (triplet) inTriplet = 2;
        const written = Number(top || 1) / (slash ? Number(bottom || 2) : 1);
        length += inTriplet > 0 ? (written * 2) / 3 : written;
        inTriplet -= 1;
      }
      return { length, full, change };
    };
    // Only the bar lines inside a line divide bars: a line may end mid-bar.
    const lines = tune.lines.map((line) => line.split('|').map(read));
    lines.forEach((bars, i) => {
      bars
        .slice(1, -1)
        .forEach((bar) =>
          expect(bar.length, `line ${i + 1}`).toBeCloseTo(bar.full)
        );
      if (!i) return;
      const before = lines[i - 1].at(-1);
      if (bars[0].change) {
        expect(before.length, `line ${i}`).toBeCloseTo(before.full);
        expect(bars[0].length, `line ${i + 1}`).toBeCloseTo(bars[0].full);
        return;
      }
      // The book prints bars of six half notes here, over the double bars.
      const long =
        id === 'whitehall' ||
        id === 'rexGlorioseAndernach' ||
        (id === 'andernach' && i === 3);
      const full = long ? 6 : bars[0].full;
      const across = (before.length + bars[0].length) / full;
      expect(across, `into line ${i + 1}`).toBeCloseTo(Math.round(across));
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
    ['angelsSong', '65 65 65 67 69 70 67 72', '72 70 69 67 65 69 67 65'],
    [
      'verbumSupernum',
      '67 69 67 69 72 71 69 67 64 65 67',
      '67 69 67 69 72 71 69 67 64 65 67',
    ],
    ['cannons', '65 60 64 65 67 68 70 67', '67 72 65 70 72 68 67 67 65 65'],
    [
      'christeDuBeistand',
      '62 62 64 65 64 69 71 72 74 71 69',
      '66 67 67 67 66 67 64 62 62 62 61 62',
    ],
  ])('%s has its first and last lines at pitch', (id, first, last) => {
    const { notes } = tuneTimeline(read(tuneWithWords(id)).setUpAudio(), 60);
    const midi = notes.map((note) => note.midi).join(' ');
    expect(midi.startsWith(`${first} `)).toBe(true);
    expect(midi.endsWith(` ${last}`)).toBe(true);
  });

  it('hear a tied note once, and light both its notes', () => {
    const tune = tuneWithWords('babylonsStreams');
    const { notes } = tuneTimeline(read(tune).setUpAudio(), tune.tempo);
    const heard = heardNotes(tune.lines);
    expect(heard.slice(0, 6)).toEqual([0, 1, 2, 3, 3, 4]);
    expect(notes).toHaveLength(heard.at(-1) + 1);
    // B, three half notes long.
    expect(notes[3].midi).toBe(71);
    expect(notes[3].end - notes[3].start).toBeCloseTo((3 * 60) / tune.tempo);
  });

  it.each(Object.keys(HYMN_TUNES))('%s lights each note it plays', (id) => {
    const tune = tuneWithWords(id);
    const { notes } = tuneTimeline(read(tune).setUpAudio(), tune.tempo);
    expect(notes).toHaveLength(heardNotes(tune.lines).at(-1) + 1);
  });

  it('play a triplet in the time of a half note', () => {
    const tune = tuneWithWords('christeDuBeistand');
    const { notes } = tuneTimeline(read(tune).setUpAudio(), tune.tempo);
    const half = 60 / tune.tempo;
    expect(notes[5].end - notes[5].start).toBeCloseTo((half * 2) / 3);
    expect(notes[6].end - notes[5].start).toBeCloseTo(half);
  });

  it('play at the metronome mark of the book', () => {
    // Illsley: 32 half notes at 56 a minute, a half note first.
    const tune = tuneWithWords('illsley');
    const timeline = tuneTimeline(read(tune).setUpAudio(), tune.tempo);
    expect(timeline.syllables[0]).toEqual({ index: 0, start: 0, end: 60 / 56 });
    expect(timeline.duration).toBeCloseTo((32 * 60) / 56);
  });
});

describe('a hymn, for a reader who chose the modern tunes', () => {
  beforeAll(() => setHymnMusic('tune'));
  afterAll(() => setHymnMusic('chant'));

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

  it('links its tune to the page of the book that prints it', () => {
    const link = show(1).findComponent(HymnTune).get('a');
    expect(link.text()).toBe('no. 259');
    expect(link.attributes('href')).toBe(tunePageUrl(hymnTuneFor(1)));
    expect(link.attributes('href')).toContain(
      'theenglishhymnal00milfuoft/page/n408/'
    );
  });

  it('has the music of the verse it begins with, when used in part', () => {
    expect(hymnTuneFor(123).lines[0]).toMatch(/^E/);
    expect(hymnTuneFor(123, 4).lines[0]).toMatch(/^B/);
    expect(hymnTuneFor(94, 3).name).toBe('Andernach');
    const wrapper = mount(OfficeHymn, {
      props: {
        hymn: officeHymnFor(
          'morning_prayer',
          new Date(2026, 3, 25),
          'Mark the Evangelist'
        ),
      },
      global: { stubs: { UiButton: true } },
    });
    expect(wrapper.findComponent(HymnTune).props('tune').words[0]).toBe(
      'On that fair day of Pas-chal joy'
    );
  });

  it('has a note under a tune that needs one', () => {
    const text = (number) => show(number).findComponent(HymnTune).text();
    expect(text(2)).toContain('no. 2. It is in free rhythm');
    expect(text(1)).toContain('no. 259.');
  });

  it('is words alone where there is no tune', () => {
    const wrapper = mount(OfficeHymn, {
      props: { hymn: { ...OFFICE_HYMNS[1], number: 999 } },
    });
    expect(wrapper.findComponent(HymnTune).exists()).toBe(false);
    expect(hymnTuneFor(999)).toBeNull();
  });
});
