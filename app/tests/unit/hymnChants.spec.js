// @vitest-environment jsdom

import { mount } from '@vue/test-utils';
import abcjs from 'abcjs';
import { afterEach, describe, expect, it } from 'vitest';

import HymnTune from '@/components/HymnTune.vue';
import OfficeHymn from '@/components/OfficeHymn.vue';
import { CHANTS_FOR_HYMNS, HYMN_CHANTS } from '@/data/hymnChants';
import { OFFICE_HYMNS } from '@/data/officeHymns';
import { pulseFor } from '@/helpers/chantPlayer';
import {
  chantTimeline,
  heardNotes,
  hymnChantFor,
  notesPerSyllable,
  syllablesOf,
  tuneAbc,
} from '@/helpers/hymnTunes';
import {
  isFeria,
  officeHymnFor,
  officeHymns,
  reloadOfficeHymns,
  setHymnChoice,
  setHymnMusic,
} from '@/helpers/officeHymns';

const read = (chant) => abcjs.parseOnly(tuneAbc(chant))[0];

// 124 is only sung from verse 4, which has its own melody.
const settings = [
  ...Object.keys(CHANTS_FOR_HYMNS)
    .filter((number) => number !== '124')
    .map((number) => [number, 1]),
  ['123', 4],
  ['124', 4],
];

// Each chant once, with words.
const chants = Object.keys(HYMN_CHANTS).map((id) => {
  if (id === 'tristesErant') return [id, hymnChantFor(123, { verse: 4 })];
  if (id === 'teLucisFeria') return [id, hymnChantFor(264, { feria: true })];
  const number = Object.keys(CHANTS_FOR_HYMNS).find(
    (n) => CHANTS_FOR_HYMNS[n].chant === id
  );
  return [id, hymnChantFor(number)];
});

const plain = (words) =>
  words.replace(/-/g, '').replace(/=/g, '-').replace(/~/g, ' ');

describe('the words under the chants', () => {
  it('are there for every office hymn', () => {
    expect(Object.keys(CHANTS_FOR_HYMNS)).toEqual(Object.keys(OFFICE_HYMNS));
  });

  it.each(settings)(
    'of hymn %s from verse %s are its own, a note to a syllable',
    (number, verse) => {
      const { lines, words } = hymnChantFor(number, { verse });
      expect(words).toHaveLength(lines.length);
      lines.forEach((line, i) => {
        for (const under of [words[i]].flat()) {
          expect(syllablesOf(under)).toHaveLength(
            notesPerSyllable(line).length
          );
        }
      });
      if (number === '22') return;
      expect(words.map(plain)).toEqual(OFFICE_HYMNS[number].verses[verse - 1]);
    }
  );

  it('are all twelve verses of Laetabundus, two by two', () => {
    const { words } = hymnChantFor(22);
    const { verses } = OFFICE_HYMNS[22];
    [0, 1].forEach((row) =>
      expect(plain(words.map((pair) => pair[row]).join(' '))).toBe(
        verses
          .filter((_, i) => i % 2 === row)
          .flat()
          .join(' ')
      )
    );
  });
});

describe('the chants', () => {
  it.each(chants)('%s is read without warnings', (_, chant) => {
    expect(read(chant).warnings).toBeUndefined();
  });

  // Plainsong has the white notes and B flat. A melody written out at another
  // pitch still has only those, so a wrong or missing accidental shows here.
  it.each(chants)('%s keeps to the notes of plainsong', (_, chant) => {
    const { notes } = chantTimeline(read(chant).setUpAudio(), chant.lines);
    const gamut = [0, 2, 4, 5, 7, 9, 10, 11];
    const fits = [...Array(12).keys()].some((up) =>
      notes.every(({ midi }) => gamut.includes((midi + up) % 12))
    );
    expect(fits).toBe(true);
  });

  it.each(chants)('%s lights each note it plays', (_, chant) => {
    const { notes } = chantTimeline(read(chant).setUpAudio(), chant.lines);
    expect(notes).toHaveLength(heardNotes(chant.lines).at(-1) + 1);
  });

  // The pitches as printed, to catch a slip in the notation (C4 = 60).
  it.each([
    ['conditorAlme', '67 63 67 70 72 72 68 70', '63 67 68 70 68 67 65 67'],
    ['veniRedemptor', '63 65 65 72 73 72 72 72 70', '67 68 65 63 63 65'],
    ['pangeLingua', '64 64 64 62 67 67 69 72 72', '69 71 67 69 67 65 62 64'],
    ['teLucisFeast', '69 72 69 69 71 72 69 69', '69 69 67 65 69 69 67 67'],
    ['teLucisFeria', '67 70 70 70 70 72 70 69', '70 70 70 70 67 69 67 65'],
    ['christeSanctorum', '69 67 69 67 65 64 65', '65 67 69 67 64 65 64 62 62'],
    ['laetabundus', '64 66 64 66 68 64 69', '66 62 66 64'],
  ])('%s begins and ends at pitch', (id, first, last) => {
    const chant = chants.find(([name]) => name === id)[1];
    const { notes } = chantTimeline(read(chant).setUpAudio(), chant.lines);
    const midi = notes.map((note) => note.midi).join(' ');
    expect(midi.startsWith(`${first} `)).toBe(true);
    expect(midi.endsWith(` ${last}`)).toBe(true);
  });

  it('are sung in equal notes, with a hold at the end of each line', () => {
    const chant = hymnChantFor(264, { feria: true });
    const { notes, duration } = chantTimeline(
      read(chant).setUpAudio(),
      chant.lines
    );
    const pulse = pulseFor('normal');
    const lengths = notes.map(({ start, end }) => (end - start) / pulse);
    lengths.forEach((length, i) =>
      expect(length).toBeCloseTo(i % 8 === 7 ? 2 : 1)
    );
    expect(notes[8].start - notes[7].end).toBeCloseTo(pulse / 2);
    expect(duration).toBe(notes.at(-1).end);
  });

  it('hold the lines that share a staff in Laetabundus', () => {
    const chant = hymnChantFor(22);
    const { notes } = chantTimeline(read(chant).setUpAudio(), chant.lines);
    const pulse = pulseFor('normal');
    // "Come rejoicing," is six notes.
    expect(notes[5].end - notes[5].start).toBeCloseTo(2 * pulse);
    expect(notes[4].end - notes[4].start).toBeCloseTo(pulse);
  });
});

describe('the chant at Compline', () => {
  const compline = (year, month, day, feast) => {
    const hymn = officeHymnFor(
      'compline',
      new Date(year, month - 1, day),
      feast
    );
    return hymnChantFor(hymn.number, { feria: hymn.feria }).key;
  };

  it('is one for Sundays and feasts and one for ferias', () => {
    expect(compline(2026, 12, 20, 'The Fourth Sunday of Advent')).toBe('C');
    expect(compline(2026, 12, 19, 'Eve of The Fourth Sunday of Advent')).toBe(
      'C'
    );
    expect(
      compline(2026, 12, 22, 'Tuesday after the Fourth Sunday of Advent')
    ).toBe('Bb');
  });

  it('goes by the names the calendar gives', () => {
    const day = new Date(2026, 1, 18);
    [
      'Ash Wednesday',
      'Ember Day (Spring Friday)',
      'Rogation Day (Monday)',
      'Canada Day (Canada)',
      'Thanksgiving Day (United States)',
    ].forEach((name) => expect(isFeria(day, name), name).toBe(true));
    [
      'Palm Sunday',
      'The Day of Pentecost: Whitsunday',
      'The Presentation of Our Lord Jesus Christ in the Temple (Candlemas)',
      'Eve of Ascension Day',
    ].forEach((name) => expect(isFeria(day, name), name).toBe(false));
    expect(isFeria(day)).toBe(true);
    expect(isFeria(new Date(2026, 1, 22))).toBe(false);
  });
});

describe('the music with a hymn', () => {
  afterEach(() => {
    window.localStorage.clear();
    reloadOfficeHymns();
  });

  const show = (hymn) =>
    mount(OfficeHymn, {
      props: { hymn },
      global: {
        stubs: { UiButton: { template: '<button><slot /></button>' } },
      },
    });
  const music = (wrapper) => wrapper.findComponent(HymnTune);

  it('is its chant unless the reader chooses the modern tune', async () => {
    expect(officeHymns.music).toBe('chant');
    const wrapper = show({ number: 1, ...OFFICE_HYMNS[1] });
    expect(music(wrapper).text()).toContain(
      'Chant: mode iv, from the Sarum Antiphoner; no. 1.'
    );
    expect(music(wrapper).text()).toContain('Play the chant');
    expect(music(wrapper).get('a').attributes('href')).toContain('/page/n32/');

    setHymnMusic('tune');
    await wrapper.vm.$nextTick();
    expect(music(wrapper).text()).toContain('Tune: Angels’ Song');
    expect(music(wrapper).text()).toContain('Play the tune');
  });

  it('is remembered on this device', () => {
    setHymnMusic('tune');
    officeHymns.music = 'chant';
    reloadOfficeHymns();
    expect(officeHymns.music).toBe('tune');
    setHymnMusic('chant');
    reloadOfficeHymns();
    expect(officeHymns.music).toBe('chant');
  });

  it('is for the verse it begins with, when used in part', () => {
    const wrapper = show(
      officeHymnFor(
        'morning_prayer',
        new Date(2026, 3, 25),
        'Mark the Evangelist'
      )
    );
    expect(music(wrapper).props('tune').words[0]).toBe(
      'On that fair day of Pas-chal joy'
    );
    expect(music(wrapper).text()).toContain('mode iv');
  });

  it('is drawn afresh when the same hymn has another chant', async () => {
    const compline = { number: 264, ...OFFICE_HYMNS[264] };
    const wrapper = show({ ...compline, feria: false });
    const before = music(wrapper).vm;
    await wrapper.setProps({ hymn: { ...compline, feria: true } });
    expect(music(wrapper).props('tune').key).toBe('Bb');
    expect(music(wrapper).vm).not.toBe(before);
  });

  it('is left out for a hymn without any', () => {
    expect(hymnChantFor(999)).toBeNull();
    expect(music(show({ ...OFFICE_HYMNS[1], number: 999 })).exists()).toBe(
      false
    );
  });

  it('is left out for a hymn of another book, whatever its number there', () => {
    for (const choice of ['appointed', 'ken']) {
      setHymnChoice(choice);
      // The Hymner's no. 3, and Bishop Ken's Morning Hymn.
      const hymn = officeHymnFor('morning_prayer', new Date(2026, 11, 16));
      expect(hymn.book).toBe(choice === 'ken' ? 'ken' : 'hymner');
      expect(music(show(hymn)).exists()).toBe(false);
      expect(music(show({ ...hymn, number: 1 })).exists()).toBe(false);
    }
    setHymnChoice('appointed');
  });
});
