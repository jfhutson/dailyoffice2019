import { readdirSync } from 'node:fs';
import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import OfficeLines from '../../src/components/OfficeLines.vue';
import PrayerInitial from '../../src/components/PrayerInitial.vue';
import lessons from '../../src/data/lessonInitials.json';
import initials from '../../src/data/prayerInitials.json';
import { displayState } from '../../src/helpers/displayPreferences';
import {
  markPrayerInitials,
  pictureInTurn,
  prayerPicture,
  prayerPictures,
  prayerTurn,
} from '../../src/helpers/prayerInitials';
import crops from '../../scripts/prayer-initials.json';
import psalmCrops from '../../scripts/psalm-initials.json';

const FOLDER = 'public/painted/prayers';

// How each prayer begins, in every wording that the office has of it
const OPENINGS = {
  exhortation: [
    'Dearly beloved, the Scriptures teach us to acknowledge our many sins',
    'Dearly beloved, the Scripture teacheth us to acknowledge our many sins',
  ],
  confession: ['Almighty and most merciful Father,'],
  'compline-confession': [
    'Almighty God and Father, we confess to you,',
    'Almighty God and Father, we confess to thee, ',
  ],
  absolution: [
    'Almighty God, the Father of our Lord Jesus Christ, desires not the',
    'Almighty God, the Father of our Lord Jesus Christ, desireth not the',
  ],
  pardon: [
    'Grant to your faithful people, merciful Lord, pardon and peace;',
    'Grant, we beseech thee, merciful Lord, to thy faithful people pardon',
  ],
  creed: ['I believe in God, the Father almighty,'],
  'our-father': ['Our Father, who art in heaven,', 'Our Father in heaven,'],
  peace: [
    'O God, the author of peace and lover of concord, to know you is eternal',
    'O God, who art the author of peace and lover of concord, in knowledge',
  ],
  grace: [
    'O Lord, our heavenly Father, almighty and everlasting God, you have',
    'O Lord, our heavenly Father, Almighty and everlasting God, who hast',
  ],
  'holy-desires': [
    'O God, the source of all holy desires, all good counsels, and all',
    'O God, from whom all holy desires, all good counsels, and all just',
  ],
  perils: [
    'Lighten our darkness, we beseech you, O Lord; and by your great mercy',
    'Lighten our darkness, we beseech thee, O Lord; and by thy great mercy',
  ],
  clergy: [
    'Almighty and everlasting God, who alone works great marvels: Send down',
    'Almighty and everlasting God, who alone workest great marvels: Send',
  ],
  thanksgiving: ['Almighty God, Father of all mercies,'],
  chrysostom: [
    'Almighty God, you have given us grace at this time, with one accord',
    'Almighty God, who hast given us grace at this time, with one accord',
  ],
  'the-grace': ['The grace of our Lord Jesus Christ, and the love of God, and'],
  litany: ['O God the Father, Creator of heaven and earth,'],
  rest: ['Almighty God, who after the creation of the world rested from all'],
  presence: ['Lord Jesus, stay with us, for evening is at hand and the day'],
  watch: ['Keep watch, dear Lord, with those who work, or watch, or weep'],
};

const leader = (content, more) => ({ line_type: 'leader', content, ...more });
const opening = (content, more) => leader(content, { drop_cap: true, ...more });
const people = (content, more) => ({
  line_type: 'congregation',
  content,
  ...more,
});
const heading = (content) => ({ line_type: 'heading', content });

const mountLines = (...lines) =>
  mount(OfficeLines, { props: { modules: [{ name: 'Prayers', lines }] } });
const pictures = (wrapper) =>
  wrapper
    .findAll('.prayer-initial__picture')
    .map((picture) => picture.attributes('src'));

beforeEach(() => {
  displayState.dropCaps = true;
});
afterEach(() => {
  displayState.dropCaps = false;
});

describe('the prayers of an office', () => {
  it('open with their painted letters', () => {
    const wrapper = mountLines(
      heading('The Apostles’ Creed'),
      people(OPENINGS.creed[0], { drop_cap: true, indented: 'hanging-indent' }),
      people('creator of heaven and earth.', { indented: 'indent' }),
      heading('A Collect for Grace'),
      opening(OPENINGS.grace[0])
    );
    expect(pictures(wrapper)).toEqual([
      '/painted/prayers/creed.webp',
      '/painted/prayers/grace.webp',
    ]);
    const link = wrapper.get('a.prayer-initial');
    const about =
      'Initial I of Psalm 119, verse 137: The dove of the Holy Spirit; below, ' +
      'a priest prays. Lewis Psalter, fol. 153r';
    expect(link.attributes('title')).toBe(about);
    expect(link.get('img').attributes('alt')).toBe(about);
    expect(link.attributes('href')).toBe(
      'https://openn.library.upenn.edu/Data/0023/html/lewis_e_185.html#a153r'
    );
  });

  it('keep their words whole, without a second initial', () => {
    const wrapper = mountLines(opening(OPENINGS.grace[0], { id: 5 }));
    const paragraph = wrapper.get('p');
    expect(paragraph.text()).toBe(OPENINGS.grace[0]);
    expect(paragraph.classes()).not.toContain('drop-cap');
    // The audio player finds the paragraph right after the line's anchor.
    const anchor = wrapper.get('[data-line-id="5"]');
    expect(anchor.element.nextElementSibling).toBe(paragraph.element);
  });

  it('have a letter of the alphabet when they have no picture', () => {
    const wrapper = mountLines(
      heading('Collect of the Day'),
      opening('Stir up your power, O Lord, and with great might come among us')
    );
    expect(pictures(wrapper)).toEqual([]);
    expect(wrapper.get('p').classes()).toContain('drop-cap');
  });

  it('have only their own letter in a run of prayers', () => {
    const lines = [
      opening(OPENINGS.perils[0]),
      opening('Be our light, O Lord'),
    ];
    const wrapper = mountLines(...lines);
    expect(pictures(wrapper)).toEqual(['/painted/prayers/perils.webp']);
    // The woodcut of the run was the first prayer's: the second gets none.
    const second = wrapper.findAll('p')[1];
    expect(second.classes()).toContain('drop-cap');
    expect(second.classes()).not.toContain('drop-cap--woodcut');
  });

  it('are as the server sends them with the Initials setting off', () => {
    displayState.dropCaps = false;
    const wrapper = mountLines(opening(OPENINGS.grace[0]));
    expect(pictures(wrapper)).toEqual([]);
    expect(wrapper.get('p').classes()).not.toContain('drop-cap');
  });

  it('get a letter only where they open', () => {
    // The same words within a prayer, or as a rubric, are left alone.
    const module = {
      name: 'Prayers',
      lines: [
        opening('Let us pray.'),
        leader(OPENINGS.grace[0]),
        { line_type: 'rubric', content: OPENINGS.creed[0] },
      ],
      dropCaps: new Set([0, 2]),
    };
    const { lines, dropCaps } = markPrayerInitials(module);
    expect(lines).toEqual(module.lines);
    expect([...dropCaps]).toEqual([0, 2]);
  });
});

describe('PrayerInitial', () => {
  const mountInitial = (initial, more) =>
    mount(PrayerInitial, { props: { line: { initial, ...more } } });
  const classes = (initial, more) =>
    mountInitial(initial, more).get('a').classes();
  const size = (wrapper) =>
    Number(wrapper.get('a').element.style.getPropertyValue('--size'));

  it('sets the Creed’s I, a tall strip, taller than the others', () => {
    expect(size(mountInitial('pardon'))).toBe(1);
    expect(size(mountInitial('confession'))).toBe(1.4);
    expect(size(mountInitial('creed'))).toBe(2.6);
    // Only for these does the book view keep that much room.
    const tall = (name) => classes(name).includes('prayer-initial--tall');
    expect(Object.keys(initials).filter(tall).sort()).toEqual([
      'absolution',
      'at-the-altar',
      'chrysostom',
      'compline-confession',
      'creed',
      'expulsion',
      'humbled-king',
      'limbo',
      'lion',
      'perils',
      'risen-christ',
      'teaching',
      'trumpet-angel',
      'watch',
    ]);
    const long = (name) => classes(name).includes('prayer-initial--long');
    expect(Object.keys(initials).filter(long).sort()).toEqual([
      'chrysostom',
      'compline-confession',
      'expulsion',
      'humbled-king',
    ]);
  });

  it('names a letter by its scene alone when its text is not known', () => {
    expect(mountInitial('peace').get('a').attributes('title')).toBe(
      'Initial O: The risen Christ with Thomas and the other apostles. ' +
        'French manuscript, 1500–1525, Free Library of Philadelphia, Lewis E M 14:8'
    );
  });

  it('leaves room for the hanging indent of a prayer in short lines', () => {
    const lines = 'prayer-initial--lines';
    expect(classes('grace')).not.toContain(lines);
    expect(classes('creed', { indented: 'hanging-indent' })).toContain(lines);
  });

  it('leaves the text its own first letter when it cannot be loaded', async () => {
    const wrapper = mountInitial('grace');
    await wrapper.get('img').trigger('error');
    expect(wrapper.find('a').exists()).toBe(false);
    // The next prayer tries its own.
    await wrapper.setProps({ line: { initial: 'peace' } });
    expect(wrapper.find('img').exists()).toBe(true);
  });

  it('says where a letter with a tall stem starts, for the text beside it', () => {
    const low = Object.keys(initials).filter((name) => initials[name].top);
    expect(low.sort()).toEqual([
      'chrysostom',
      'compline-confession',
      'expulsion',
      'humbled-king',
      'perils',
      'the-grace',
      'trumpet-angel',
      'watch',
    ]);
    const wrapper = mountInitial('watch');
    const { style } = wrapper.get('.prayer-initial').element;
    expect(style.getPropertyValue('--top')).toBe(String(initials.watch.top));
    const { width, height } = initials.watch;
    expect(style.getPropertyValue('--aspect')).toBe(String(width / height));
    expect(wrapper.find('.prayer-initial-drop').exists()).toBe(true);
    expect(mountInitial('pardon').find('.prayer-initial-drop').exists()).toBe(
      false
    );
  });
});

describe('the letters of the prayers', () => {
  it('are found by the words that open the prayer, old or new', () => {
    const listed = Object.keys(OPENINGS).flatMap(prayerPictures);
    const prayers = listed.filter((name) => !lessons[name]);
    expect([...new Set(prayers)].sort()).toEqual(Object.keys(initials).sort());
    for (const [name, openings] of Object.entries(OPENINGS)) {
      for (const words of openings) {
        expect(prayerPicture(words), words).toBe(name);
        for (const picture of prayerPictures(name)) {
          const { letter } = initials[picture] || lessons[picture];
          expect(words[0], `${words}: ${picture}`).toBe(letter);
        }
      }
    }
  });

  it('are not given to other prayers, or to other languages', () => {
    for (const words of [
      'O God, make speed to save us;',
      'O God, the King eternal, whose light divides the day from the night',
      'Almighty God, to you all hearts are open, all desires known, and',
      'Almighty and everlasting God, you hate nothing you have made and',
      'Creo en Dios, Padre todopoderoso,',
      'Padre nuestro que estás en el cielo,',
      '我信上帝，全能的父，',
      '',
      undefined,
    ]) {
      expect(prayerPicture(words), String(words)).toBe(null);
    }
  });

  it('have a picture for each one listed, and no others', () => {
    const files = readdirSync(FOLDER).map((name) => name.replace('.webp', ''));
    expect(files.sort()).toEqual(Object.keys(initials).sort());
    expect(Object.keys(crops)).toEqual(Object.keys(initials));
    for (const [name, { height }] of Object.entries(initials)) {
      expect(height, name).toBe(Math.round(320 * (crops[name].size || 1)));
    }
  });

  it('link to the page of the psalter that they were cut from', () => {
    const pages = new Map(
      Object.values(psalmCrops).map(({ folio, page }) => [folio, page])
    );
    const cut = Object.entries(crops).filter(([, { page }]) => page);
    expect(cut).toHaveLength(7);
    for (const [name, { page }] of cut) {
      const [, folio] = initials[name].link.split('#a');
      expect(pages.get(folio), name).toBe(page);
      expect(initials[name].source, name).toBe(`Lewis Psalter, fol. ${folio}`);
    }
  });
});

describe('the pictures of a prayer said every day', () => {
  const DAILY = Object.keys(OPENINGS).filter(
    (name) => prayerPictures(name).length > 1
  );
  // The pictures at one office, for so many days from the end of a year
  const run = (name, office, days) =>
    Array.from({ length: days }, (_, day) =>
      pictureInTurn(name, prayerTurn(office, new Date(2026, 11, 20 + day)))
    );

  it('are three or more, all different', () => {
    expect(DAILY).toHaveLength(12);
    for (const name of DAILY) {
      const pictures = prayerPictures(name);
      expect(pictures.length, name).toBeGreaterThan(2);
      expect(new Set(pictures).size, name).toBe(pictures.length);
    }
  });

  it.each(DAILY)('of %s all have their turn, in no fixed order', (name) => {
    const count = prayerPictures(name).length;
    const shown = run(name, 'compline', 400);
    shown.slice(1).forEach((picture, day) => {
      expect(picture, `day ${day + 1}`).not.toBe(shown[day]);
    });
    prayerPictures(name).forEach((picture) => {
      const times = shown.filter((other) => other === picture).length;
      expect(Math.abs(times - 400 / count), picture).toBeLessThan(3);
    });
    const orders = new Set();
    for (let day = 0; day + count <= 400; day += count) {
      orders.add(shown.slice(day, day + count).join());
    }
    expect(orders.size).toBeGreaterThan(count);
  });

  it('differ between the offices of a day', () => {
    for (let day = 1; day <= 31; day += 1) {
      const at = (office) =>
        pictureInTurn('our-father', prayerTurn(office, new Date(2026, 4, day)));
      const offices = [
        'morning_prayer',
        'midday_prayer',
        'evening_prayer',
        'compline',
      ];
      expect(new Set(offices.map(at)).size).toBe(4);
    }
  });

  it('stay the same all day, and across a change of the clocks', () => {
    const turn = (...time) => prayerTurn('compline', new Date(...time));
    expect(turn(2026, 2, 8, 23, 59)).toEqual(turn(2026, 2, 8));
    expect(turn(2026, 2, 9).day - turn(2026, 2, 8).day).toBe(1);
    expect(prayerTurn('compline', null)).toBeNull();
  });

  it('are shown in the office, a lesson’s from its own folder', () => {
    const shown = new Set();
    for (let day = 1; day <= 8; day += 1) {
      const wrapper = mount(OfficeLines, {
        props: {
          modules: [
            { name: 'Prayers', lines: [opening(OPENINGS.presence[0])] },
          ],
          initialsTurn: prayerTurn('compline', new Date(2026, 4, day)),
        },
      });
      pictures(wrapper).forEach((picture) => shown.add(picture));
    }
    expect([...shown].sort()).toEqual([
      '/painted/lessons/emmaus.webp',
      '/painted/lessons/the-way.webp',
      '/painted/prayers/presence.webp',
      '/painted/prayers/teaching.webp',
    ]);
  });
});
