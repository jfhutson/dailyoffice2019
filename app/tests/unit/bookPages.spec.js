import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import Collect from '../../src/components/Collect.vue';
import OfficeHeading from '../../src/components/OfficeHeading.vue';
import OfficeLines from '../../src/components/OfficeLines.vue';
import {
  bookPageUrl,
  libraryPage,
  withBookPages,
} from '../../src/helpers/bookPages';

const line = (line_type, content) => ({ line_type, content });

// The page given to a heading with these lines under it
function page(office, heading, ...lines) {
  const modules = [
    { name: 'Part', lines: [line('heading', heading), ...lines] },
  ];
  return withBookPages(modules, office)[0].lines[0].book_page;
}

describe('pages of the printed book', () => {
  it('finds the headings of the office that is open', () => {
    expect(page('morning_prayer', 'The Prayers')).toBe(21);
    expect(page('midday_prayer', 'The Prayers')).toBe(37);
    expect(page('evening_prayer', 'The Prayers')).toBe(47);
    expect(page('compline', 'The Prayers')).toBe(62);
    expect(page('family_midday_prayer', "The Lord's Prayer")).toBe(70);
  });

  it('finds an opening sentence by its citation', () => {
    const sentence = (citation) => line('citation', citation);
    expect(
      page('morning_prayer', 'Opening Sentence', sentence('LUKE 2:10-11'))
    ).toBe(27);
    expect(
      page('evening_prayer', 'Opening Sentence', sentence('DANIEL 9:9'))
    ).toBe(54);
    expect(
      page('family_morning_prayer', 'Opening Sentence', sentence('Psalm 51:15'))
    ).toBe(67);
  });

  it('finds the other suffrages of Evening Prayer', () => {
    const first = 'That this evening may be holy, good, and peaceful,';
    expect(
      page('evening_prayer', 'The Suffrages', line('leader_dialogue', first))
    ).toBe(48);
    expect(
      page(
        'evening_prayer',
        'The Suffrages',
        line('leader_dialogue', 'O Lord, show your mercy upon us;')
      )
    ).toBe(47);
  });

  it('finds a psalm in the Psalter, by its first verse', () => {
    expect(page('morning_prayer', 'Psalm 1')).toBe(270);
    expect(page('morning_prayer', 'Psalm 2')).toBe(270);
    expect(page('morning_prayer', 'Psalm 23')).toBe(295);
    expect(page('morning_prayer', 'Psalm 119:73-88')).toBe(432);
    expect(page('evening_prayer', 'Psalm 150')).toBe(467);
    expect(page('evening_prayer', 'Psalm 151')).toBeUndefined();
  });

  it('finds a psalm in the office that prints it', () => {
    expect(page('midday_prayer', 'Psalm 121')).toBe(34);
    expect(page('compline', 'Psalm 134')).toBe(60);
    expect(page('family_close_of_day_prayer', 'Psalm 134')).toBe(73);
  });

  it('finds a canticle in any office, in capitals or not', () => {
    expect(page('morning_prayer', 'BENEDICTUS ES, DOMINE')).toBe(18);
    expect(page('evening_prayer', 'Magna et mirabilia')).toBe(79);
    expect(page('evening_prayer', 'NUNC DIMITTIS')).toBe(46);
    expect(page('compline', 'Nunc Dimittis')).toBe(64);
  });

  it('finds a collect by its words, contemporary or traditional', () => {
    const collect = (text) =>
      page('morning_prayer', 'Collect of the Day', line('leader', text));
    expect(
      collect(
        'Almighty God, give us grace to cast away the works of darkness, and put on the armor of light'
      )
    ).toBe(598);
    expect(
      collect(
        'Almighty God, give us grace that we may cast away the works of darkness, and put upon us the armour of light'
      )
    ).toBe(598);
  });

  it("finds a saint's common, whatever the name", () => {
    const collect = (text) =>
      page('evening_prayer', 'Collect of the Day', line('leader', text));
    expect(
      collect(
        'Almighty God, you gave your servant Alban boldness to confess the Name of our Savior Jesus Christ'
      )
    ).toBe(637);
    expect(
      collect(
        'O God, by your grace your servants John and Charles Wesley, kindled by the flame of your love, became burning and shining lights'
      )
    ).toBe(639);
  });

  it('tells the collects of the two offices apart, in Family Prayer too', () => {
    expect(page('morning_prayer', 'A Collect for Peace')).toBe(23);
    expect(page('evening_prayer', 'A Collect for Peace')).toBe(49);
    expect(page('family_early_evening_prayer', 'A Collect for Peace')).toBe(49);
  });

  it('finds an occasional prayer the reader has added', () => {
    const prayer = line(
      'leader',
      'O God of peace, who hast taught us that in returning and rest we shall be saved'
    );
    expect(page('morning_prayer', 'For Quiet Confidence', prayer)).toBe(670);
    const [compline] = withBookPages(
      [
        {
          name: 'Prayers',
          lines: [
            line('heading', 'The Prayers'),
            line('subheading', 'For Quiet Confidence'),
            prayer,
            line('subheading', 'A Collect for Evening'),
            prayer,
          ],
        },
      ],
      'compline'
    );
    expect(compline.lines.map((l) => l.book_page)).toEqual([
      62,
      670,
      ...Array(3).fill(undefined),
    ]);
  });

  it('tells apart occasional prayers with one title', () => {
    const title = 'For the Mission of the Church';
    const find = (text) => page('morning_prayer', title, line('leader', text));
    expect(find('O God, you have made of one blood all the peoples')).toBe(650);
    expect(
      find('O God, our heavenly Father, you manifested your love by sending')
    ).toBe(651);
    // From another book
    expect(find('Something else altogether is asked for here')).toBeUndefined();
  });

  it('keeps a collect of the day that is an occasional prayer too', () => {
    const text =
      'Blessed Lord, who caused all Holy Scriptures to be written for our learning';
    expect(
      page('morning_prayer', 'Collect of the Day', line('leader', text))
    ).toBe(598);
    expect(
      libraryPage({
        title: 'Before the Reading of Scripture',
        text: `<p>${text}</p>`,
      })
    ).toBe(676);
    const sunday = { title: 'The Second Sunday in Advent', text };
    expect(libraryPage({ ...sunday, tags: [{ key: 'year' }] })).toBe(598);
    // The same words in another service
    expect(
      libraryPage({ ...sunday, tags: [{ key: 'liturgical' }] })
    ).toBeUndefined();
  });

  it('tells Proper 1 from the Seventh Sunday of Epiphany', () => {
    const find = (text) =>
      libraryPage({ title: '', text, tags: [{ key: 'year' }] });
    const start = 'O God, the strength of all who put their trust in you: ';
    expect(
      find(`${start}grant us the help of your grace to keep your commandments`)
    ).toBe(615);
    expect(
      find(`${start}grant us your grace, that in keeping your commandments`)
    ).toBe(603);
  });

  it('leaves a text that is not in the book without a page', () => {
    expect(
      page('morning_prayer', 'Oración', line('leader', 'Dios todopoderoso'))
    ).toBeUndefined();
  });

  it('gives a page once while the headings stay on it', () => {
    const headings = (...titles) => ({
      name: titles[0],
      lines: titles.map((title) => line('heading', title)),
    });
    const modules = withBookPages(
      [
        headings('The Prayers', 'The Suffrages'),
        headings('A Collect for Peace', 'Not in the book'),
        headings('A Collect for Grace'),
        headings('The Suffrages'),
      ],
      'morning_prayer'
    );
    expect(
      modules.flatMap((module) => module.lines.map((l) => l.book_page))
    ).toEqual([21, undefined, 23, undefined, undefined, 21]);
  });

  it('leaves the modules of the API untouched', () => {
    const modules = [{ name: 'Part', lines: [line('heading', 'Venite')] }];
    withBookPages(modules, 'morning_prayer');
    expect(modules[0].lines[0]).not.toHaveProperty('book_page');
    expect(withBookPages(null, 'morning_prayer')).toBeNull();
    expect(withBookPages(modules, 'unknown')).toBe(modules);
  });
});

describe('the link beside a heading', () => {
  it('opens the page of the PDF, which counts ten more', () => {
    expect(bookPageUrl(11)).toMatch(/\.pdf#page=21$/);
    const modules = [
      { name: 'Invitatory', lines: [line('heading', 'Venite')] },
    ];
    const link = mount(OfficeLines, {
      props: { modules, bookPagesOf: 'morning_prayer' },
    }).get('a');
    expect(link.attributes('href')).toBe(bookPageUrl(14));
    expect(link.text()).toMatch(/^p\.\s14$/);
    expect(link.attributes('aria-label')).toBe(
      'Venite: page 14 of the Book of Common Prayer 2019 (PDF)'
    );
  });

  it('stays out of the heading, which the contents list copies', () => {
    const wrapper = mount(OfficeHeading, {
      props: { line: { ...line('heading', 'Venite'), book_page: 14 } },
    });
    expect(wrapper.get('h2').text()).toBe('Venite');
  });

  it('stands under an occasional prayer on the Collects page', () => {
    const collect = {
      uuid: '1',
      number: 24,
      title: 'For Rain',
      text: '<p>O God, our heavenly Father, by your Son Jesus Christ you have promised</p>',
    };
    const links = (props) =>
      mount(Collect, {
        props: { collect: { ...collect, ...props }, open: true },
        global: {
          stubs: {
            UiDisclosure: { template: '<div><slot /></div>' },
            UiCheckbox: true,
          },
        },
      }).findAll('.book-page-line a');
    expect(links({})[0].attributes('href')).toBe(bookPageUrl(653));
    expect(links({ text: '<p>From another book</p>' })).toHaveLength(0);
  });

  it('is absent without a page', () => {
    const wrapper = mount(OfficeHeading, {
      props: { line: line('heading', 'Something else') },
    });
    expect(wrapper.find('a').exists()).toBe(false);
  });
});
