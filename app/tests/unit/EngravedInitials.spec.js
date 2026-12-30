import { readFileSync, readdirSync } from 'node:fs';
import { flushPromises, mount, RouterLinkStub } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createStore } from 'vuex';
import OfficeLines from '../../src/components/OfficeLines.vue';
import initials from '../../src/data/engravedInitials.json';
import { resetCanticleLibrary } from '../../src/helpers/canticles';
import { displayState } from '../../src/helpers/displayPreferences';
import { markDropCap } from '../../src/helpers/dropCap';
import { collectPictures } from '../../src/helpers/engravedCollects';
import {
  engravedPsalm,
  markEngravedInitials,
} from '../../src/helpers/engravedInitials';
import UiKit from '../../src/ui';
import Canticle from '../../src/views/Canticle.vue';
import Psalm from '../../src/views/Psalm.vue';
import library from './canticles.fixture.json';
import crops from '../../scripts/engraved-initials.json';

const { getMock, routeState } = vi.hoisted(() => ({
  getMock: vi.fn(),
  routeState: { params: {} },
}));

vi.mock('axios', () => ({ default: { get: getMock } }));
vi.mock('vue-router', () => ({ useRoute: () => routeState }));
vi.mock('@/helpers/storage', () => ({
  DynamicStorage: {
    getItem: vi.fn().mockResolvedValue(null),
    setItem: vi.fn().mockResolvedValue(),
  },
}));

const FOLDER = 'public/engraved-initials';

const line = (line_type, content, more) => ({ line_type, content, ...more });
const heading = (content) => line('heading', content);
const subheading = (content) => line('subheading', content);
const section = (letter) => line('subheading', letter, { psalm_section: true });
const verse = (preface, content) =>
  line('leader', content, { preface, indented: 'hangingIndent' });
// A line that the server marks as the first of its text
const opening = (content) =>
  line('congregation', content, {
    drop_cap: true,
    indented: 'hangingIndent',
  });
const GLORIA = opening('Glory be to the Father, and to the Son; *');

const mountLines = (...lines) =>
  mount(OfficeLines, { props: { modules: [{ name: 'Office', lines }] } });
const pictures = (wrapper) =>
  wrapper
    .findAll('.prayer-initial__picture')
    .map((i) =>
      i.attributes('src').replace(/^\/engraved-initials\/|\.webp$/g, '')
    );
// The words of the paragraphs that open with a Lombardic initial
const others = (wrapper) =>
  wrapper.findAll('p.drop-cap').map((p) => p.text().split(' ')[0]);

beforeEach(() => {
  displayState.dropCaps = true;
  displayState.initialStyle = 'black';
});
afterEach(() => {
  displayState.dropCaps = false;
  displayState.initialStyle = 'color';
  displayState.chantMode = false;
});

describe('an office in the engraved style', () => {
  it('opens each psalm with its engraving, at the first verse', () => {
    const wrapper = mountLines(
      heading('The Psalms Appointed'),
      subheading('Sixty Day Cycle'),
      heading('Psalm 23'),
      subheading('Dominus regit me'),
      verse(1, 'The Lord is my shepherd; *'),
      verse(2, 'He shall feed me in green pastures *'),
      heading('Psalm 78:1-18'),
      subheading('Attendite, popule'),
      verse(1, 'Hear my teaching, O my people; *'),
      GLORIA
    );
    expect(pictures(wrapper)).toEqual(['23', '78']);
    const link = wrapper.get('a.prayer-initial');
    const about =
      'Initial T of Psalm 23: Christ the Good Shepherd (verse 1). ' +
      'Illustrated Book of Common Prayer, 1843, p. 462';
    expect(link.attributes('title')).toBe(about);
    expect(link.get('img').attributes('alt')).toBe(about);
    expect(link.attributes('href')).toBe(
      'https://archive.org/details/illustratedbooko00prot/page/n497/mode/1up'
    );
    // The Latin title is plain, and the paragraph keeps its words whole.
    expect(wrapper.find('.painted-title').exists()).toBe(false);
    expect(wrapper.findAll('h4')[1].text()).toBe('Dominus regit me');
    const first = wrapper.get('p');
    expect(first.text()).toContain('The Lord is my shepherd;');
    expect(first.get('sup').classes()).toContain('drop-cap-number');
    expect(wrapper.findAll('sup')[1].classes()).not.toContain(
      'drop-cap-number'
    );
    expect(others(wrapper)).toEqual(['Glory']);
  });

  it('sees the letter of a psalm that opens with a quotation mark', () => {
    const wrapper = mountLines(
      heading('Psalm 129'),
      subheading('Sæpe expugnaverunt'),
      verse(1, '“Many a time have they fought against me from my youth up,” *')
    );
    expect(pictures(wrapper)).toEqual(['129']);
    expect(wrapper.get('p').text()).toContain('“Many a time');
  });

  it('opens a psalm that begins with another letter with another scene', () => {
    // "Ponder my words, O Lord", in the book: this is the G of Psalm 43
    const wrapper = mountLines(
      heading('Psalm 5'),
      subheading('Verba mea auribus'),
      verse(1, 'Give ear to my words, O Lord; *'),
      heading('Psalm 5'),
      verse(1, 'Escucha, oh Señor, mis palabras; *')
    );
    expect(pictures(wrapper)).toEqual(['43']);
    const spanish = wrapper.findAll('p')[1].classes();
    expect(spanish).toContain('drop-cap');
    expect(spanish).not.toContain('drop-cap--woodcut');
  });

  it('starts the text level with a letter that is low in its picture', () => {
    const wrapper = mountLines(
      heading('PHOS HILARON'),
      opening('O gladsome light,'),
      heading('Psalm 23'),
      verse(1, 'The Lord is my shepherd; *')
    );
    expect(pictures(wrapper)).toEqual(['136', '23']);
    const [low, ...rest] = wrapper.findAll('.prayer-initial-drop');
    expect(rest).toEqual([]);
    expect(low.attributes('style')).toContain(`--top: ${initials[136].top}`);
    // Between the picture and its paragraph (book.css)
    expect(low.element.previousElementSibling.className).toContain(
      'prayer-initial'
    );
  });

  it('opens each section of Psalm 119', () => {
    const wrapper = mountLines(
      heading('Psalm 119:1-24'),
      subheading('Beati immaculati'),
      section('Aleph'),
      verse(1, 'Blessed are those who are undefiled in their ways, *'),
      section('Beth'),
      verse(9, 'How shall a young man cleanse his way? *'), // "Wherewithal"
      section('Gimel'),
      verse(17, 'O do well to your servant, that I may live *')
    );
    expect(pictures(wrapper)).toEqual(['119', '51', '119-gimel']);
    expect(wrapper.find('p.drop-cap--woodcut').exists()).toBe(false);
    expect(wrapper.findAll('h4').map((h) => h.text())).toEqual([
      'Beati immaculati',
      'Aleph',
      'Beth',
      'Gimel',
    ]);
  });

  it('opens a canticle after its antiphon, and its Gloria Patri apart', () => {
    const wrapper = mountLines(
      heading('MAGNIFICAT'),
      subheading('The Song of Mary'),
      line('rubric', 'The following Canticle is sung or said, all standing'),
      line('congregation', 'My eyes have seen the King, the Lord of hosts.'),
      opening('My soul magnifies the Lord, *'),
      line('citation', 'Luke 1:46-55'),
      GLORIA,
      heading('Benedictus'),
      opening('Blessed be the Lord, the God of Israel; *'),
      opening('Blessed be the Lord') // each picture opens one text only
    );
    expect(pictures(wrapper)).toEqual(['magnificat', 'benedictus']);
    expect(others(wrapper)).toEqual(['Glory', 'Blessed']);
    // The Magnificat's is from another book than the rest.
    const link = wrapper.get('a.prayer-initial');
    expect(link.attributes('title')).toMatch(
      /^Initial M of the Magnificat: .*\. Prayer Book of King Edward VII, 1903, p\. 61$/
    );
    expect(link.attributes('href')).toBe(
      'https://archive.org/details/prayerbookofedwa00chur/page/n84/mode/1up'
    );
  });

  it('gives a Gloria Patri its own initial after a psalm in G', () => {
    const wrapper = mountLines(heading('Psalm 48'), GLORIA);
    expect(engravedPsalm({ number: 48, text: 'Great is the Lord' })).toBe('48');
    expect(pictures(wrapper)).toEqual([]);
    expect(others(wrapper)).toEqual(['Glory']);
  });

  it('leaves room for a hanging indent only beside lines that have one', () => {
    const wrapper = mountLines(
      heading('Magnificat'),
      opening('My soul magnifies the Lord, *'),
      heading('Benedictus'),
      // Misspelled, as the server has it, so its lines are not indented
      { ...opening('Blessed be the Lord; *'), indented: 'hangingIdent' }
    );
    const letters = wrapper.findAll('.prayer-initial');
    expect(letters.map((l) => l.classes('prayer-initial--hanging'))).toEqual([
      true,
      false,
    ]);
  });

  it('opens the prayers that the book has, and keeps the others', () => {
    const wrapper = mountLines(
      heading('The Apostles’ Creed'),
      opening('I believe in God, the Father almighty,'),
      heading('A Collect for Aid against Perils'),
      opening('Lighten our darkness, we beseech you, O Lord; and by your'),
      heading('A Collect'),
      opening('Mercifully hear us, O Lord')
    );
    expect(pictures(wrapper)).toEqual(['creed', 'advent-3-epistle']);
    expect(others(wrapper)).toEqual(['Mercifully']);
  });

  it('opens the collects of the year, in either English', () => {
    const wrapper = mountLines(
      heading('Collect of the Day'),
      opening('Stir up your power, O Lord, and with great might come among us'),
      heading('Collect of the Day'),
      opening('Set us free, loving Father, from the bondage of our sins'),
      heading('Collect of the Day'),
      opening('Pour your grace into our hearts, O Lord'),
      heading('Collect of the Day'),
      opening('We beseech thee, O Lord, pour thy grace into our hearts')
    );
    expect(pictures(wrapper)).toEqual([
      'trinity-25-collect',
      'st-stephen-epistle',
      'benedic-anima-mea',
      'annunciation-collect',
    ]);
    expect(collectPictures('O God, of whom nothing is said')).toEqual([]);
  });

  it('has no woodcuts, in a reading either', () => {
    const wrapper = mount(OfficeLines, {
      props: {
        modules: [
          {
            name: 'Prayers',
            lines: [
              heading('A Collect'),
              opening('Mercifully hear us, O Lord'),
              line('html', '<p>There came some Sadducees.</p>'),
            ],
          },
        ],
      },
    });
    expect(others(wrapper)).toEqual(['Mercifully', 'There']);
    expect(wrapper.find('.drop-cap--woodcut').exists()).toBe(false);
    const reading = '<p>There came some Sadducees.</p>';
    expect(markDropCap(reading)).not.toContain('woodcut');
    displayState.initialStyle = 'woodcut';
    expect(markDropCap(reading)).toContain('drop-cap--woodcut');
  });

  // Every opening sentence, grace and blessing of the offices, in contemporary
  // and in traditional English, as the server has them
  it.each([
    ['Is it nothing to you, all you who pass by?', '30'],
    ['Is it nothing to you, all ye that pass by?', '30'],
    ['Repent, for the kingdom of heaven', 'advent-4-epistle'],
    ['Repent ye: for the kingdom of heaven', 'advent-4-epistle'],
    ['Turn your face from my sins', 'ash-wednesday-supplication'],
    ['Turn thy face from my sins', 'ash-wednesday-supplication'],
    ['If anyone would come after me', 'nicene-creed'],
    ['Whosoever will come after me', 'lent-1-epistle'],
    ['In the wilderness prepare the way', 'christmas-gospel'],
    ['Prepare ye the way of the Lord', 'easter-monday-epistle'],
    ['From the rising of the sun to its setting', 'epiphany-epistle'],
    ['For from the rising of the sun even unto', 'epiphany-epistle'],
    ['Since then we have a great high priest', 'st-stephen-epistle'],
    ['Seeing then that we have a great high priest', 'st-stephen-epistle'],
    ['You will receive power when', 'quinquagesima-epistle'],
    ['Ye shall receive power, after', 'quinquagesima-epistle'],
    ['Holy, holy, holy, is the Lord God Almighty', '55'],
    ['Holy, holy, holy is the Lord of Hosts', '55'],
    ['If then you have been raised with Christ', 'easter-epistle'],
    ['If ye then be risen with Christ', 'easter-epistle'],
    ['Grace to you and peace from God', 'deus-misereatur'],
    ['Grace be unto you and peace, from God', 'deus-misereatur'],
    ['I was glad when they said unto me', '122'],
    ['Let the words of my mouth and', 'trinity-18-collect'],
    ['The Lord is in his holy temple', 'sentences'],
    ['O send out your light and your truth', 'jubilate'],
    ['O send out thy light and thy truth', 'jubilate'],
    ['Thus says the One who is high', '97'],
    ['Thus saith the high and lofty One', '97'],
    ['The hour is coming, and is now here', 'evening-sentences'],
    ['The hour cometh, and now is', 'evening-sentences'],
    ['The Lord by wisdom founded the earth', '65'],
    ['All we like sheep have gone astray', 'easter-2-collect'],
    ['To the Lord our God belong mercy', 'ash-wednesday-epistle'],
    ['I acknowledge my transgressions', '40'],
    ['If we say we have no sin', 'nicene-creed'],
    ['If we say that we have no sin', 'nicene-creed'],
    ['Therefore stay awake—for you', 'ascension-1-epistle'],
    ['Watch ye therefore: for ye know not', 'easter-even-gospel'],
    ['Behold, the dwelling place of God', 'epiphany-6-epistle'],
    ['Behold, the tabernacle of God', 'epiphany-6-epistle'],
    ['Nations shall come to your light', 'st-thomas-epistle'],
    ['And the Gentiles shall come', 'easter-1-collect'],
    ['The Spirit and the Bride say', 'whitmonday-epistle'],
    ['The Spirit and the bride say', 'whitmonday-epistle'],
    ['There is a river whose streams', '125'],
    ['Christ is not entered into the holy places', 'lent-5-epistle'],
    ['Thanks be to God, who gives us', 'easter-gospel'],
    ['Thanks be to God, which giveth us', 'easter-gospel'],
    ['Jesus spoke to them, saying', 'lent-5-gospel'],
    ['Then spake Jesus again unto them', '119-nun'],
    ['Lord, I have loved the habitation', '15'],
    ['Let my prayer be set forth', '3'],
    ['O worship the Lord in the beauty', '47'],
    ['I will thank the Lord for giving me', '145'],
    ['O Lord, open my lips', 'venite'],
    ['O Lord, open thou my lips', 'venite'],
    ['Blessed be the God and Father of our Lord', 'trinity-23-epistle'],
    ['How excellent is your mercy, O God!', '17'],
    ['How excellent is thy mercy, O God!', '17'],
    ['I will lay me down in peace', '121'],
    ['The Lord Almighty grant us a peaceful night', '23'],
    ['The almighty and merciful Lord, Father', 'evening-grace'],
    ['The grace of our Lord Jesus Christ', 'the-grace'],
    ['May the God of hope fill us', 'easter-tuesday-epistle'],
    ['Glory to God whose power', 'gloria-in-excelsis'],
  ])('opens a sentence or grace: %s', (text, picture) => {
    expect(pictures(mountLines(opening(text)))).toEqual([picture]);
  });

  it('keeps a capital for a sentence without a fitting picture', () => {
    const wrapper = mountLines(
      heading('Opening Sentence'),
      opening('Fear not, for behold, I bring you good news'),
      heading('Dismissal'),
      opening('Thanks be to God.')
    );
    expect(pictures(wrapper)).toEqual([]);
    expect(others(wrapper)).toEqual(['Fear', 'Thanks']);
  });

  it('is left alone where nothing opens', () => {
    const module = {
      name: 'Psalms',
      lines: [
        heading('Psalm 23'),
        line('rubric', 'The Lord is my shepherd'),
        verse(1, 'The Lord is my shepherd; *'),
        verse(2, 'The Lord is my shepherd; *'),
      ],
      dropCaps: new Set([1, 3]),
    };
    const { lines, dropCaps } = markEngravedInitials(module);
    expect(lines.map(({ initial }) => initial)).toEqual([
      undefined,
      undefined,
      undefined,
      '23',
    ]);
    expect([...dropCaps]).toEqual([1]);
  });

  it('changes at once with the setting', async () => {
    const wrapper = mountLines(
      heading('Psalm 130'),
      subheading('De profundis'),
      verse(1, 'Out of the deep have I called unto you, O Lord; *'),
      heading('The Apostles’ Creed'),
      opening('I believe in God, the Father almighty,')
    );
    const sources = () =>
      wrapper.findAll('img').map((i) => i.attributes('src'));
    expect(sources()).toEqual([
      '/engraved-initials/130.webp',
      '/engraved-initials/creed.webp',
    ]);
    displayState.initialStyle = 'color';
    await wrapper.vm.$nextTick();
    expect(sources()).toEqual([
      '/painted/psalms/130.webp',
      '/painted/prayers/creed.webp',
    ]);
    displayState.dropCaps = false;
    displayState.initialStyle = 'black';
    await wrapper.vm.$nextTick();
    expect(sources()).toEqual([]);
    expect(wrapper.find('.drop-cap').exists()).toBe(false);
  });
});

describe('the Psalter in the engraved style', () => {
  const makeVerse = (number, first_half, first_half_tle, more) => ({
    id: number,
    number,
    section_heading: '',
    first_half,
    second_half: 'and so on',
    first_half_tle,
    second_half_tle: 'and so forth',
    chant: null,
    ...more,
  });
  const PSALM = {
    number: 119,
    latin_title: 'Beati immaculati',
    topics: [],
    chant_tone: { score: null, label: 'Tone VI', book: false },
    chant_recording: null,
    verses: [
      makeVerse(1, 'Blessed are those', 'Blessed are those', {
        section_heading: 'Aleph',
      }),
      makeVerse(2, 'Blessed are those', 'Blessed are they'),
      makeVerse(9, 'How shall', 'Wherewithal shall', {
        section_heading: 'Beth',
      }),
    ],
  };

  async function mountPsalm(data = PSALM) {
    const wrapper = mount(Psalm, {
      global: {
        plugins: [UiKit],
        stubs: {
          RouterLink: RouterLinkStub,
          ChantPlayer: true,
          ChantScore: true,
          ChantText: true,
          PointingEditor: true,
          Ornament: true,
        },
        mocks: {
          $route: { params: { number: String(data.number) } },
          $http: { get: vi.fn().mockResolvedValue({ data }) },
        },
      },
    });
    await flushPromises();
    return wrapper;
  }

  it('opens the psalm and its sections, in the words shown', async () => {
    const wrapper = await mountPsalm();
    expect(pictures(wrapper)).toEqual(['119', '51']);
    expect(wrapper.find('p.drop-cap').exists()).toBe(false);
    // Only the number before an initial is left out.
    const numbers = wrapper.findAll('.psalm-text sup');
    expect(numbers.map((n) => n.classes().includes('drop-cap-number'))).toEqual(
      [true, false, true]
    );
    // The picture stands right before its paragraph (book.css), but for the
    // space above the text where the letter is low, as in the first.
    const [link, second] = wrapper.findAll('a.prayer-initial');
    const drop = link.element.nextElementSibling;
    expect(drop.className).toBe('prayer-initial-drop');
    expect(drop.nextElementSibling.tagName).toBe('P');
    expect(second.element.nextElementSibling.tagName).toBe('P');
    expect(link.classes()).toContain('prayer-initial--hanging');
    // The Latin title stays at the top of the page, and none is added below.
    expect(wrapper.get('.psalm-head .page-lede').text()).toBe(
      'Beati immaculati'
    );
    expect(wrapper.findAll('.psalm-text h4').map((h) => h.text())).toEqual([
      'Aleph',
      'Beth',
    ]);

    await wrapper.setData({ traditional: true });
    expect(pictures(wrapper)).toEqual(['119', '119-beth']);
    expect(wrapper.find('p.drop-cap').exists()).toBe(false);
  });

  it('has none where the verse’s number starts the chant player', async () => {
    displayState.chantMode = true;
    const verses = [
      makeVerse(1, 'The Lord is my shepherd', 'The Lord', { chant: [[], []] }),
      makeVerse(2, 'He shall feed me', 'He shall feed me'),
    ];
    const wrapper = await mountPsalm({ ...PSALM, number: 23, verses });
    expect(pictures(wrapper)).toEqual([]);
    expect(wrapper.find('.drop-cap').exists()).toBe(false);
  });

  it('is only for that style', () => {
    const psalm = { number: 23, text: 'The Lord is my shepherd' };
    expect(engravedPsalm(psalm)).toBe('23');
    displayState.initialStyle = 'color';
    expect(engravedPsalm(psalm)).toBe(null);
  });
});

describe('the page of a canticle', () => {
  async function mountCanticle(slug) {
    resetCanticleLibrary();
    getMock.mockResolvedValue({ data: library });
    routeState.params = { slug };
    const wrapper = mount(Canticle, {
      global: {
        plugins: [UiKit, createStore({ state: { settings: {} } })],
        stubs: { RouterLink: RouterLinkStub, Ornament: true },
      },
    });
    await flushPromises();
    return wrapper;
  }

  it('opens with its engraving, in either English', async () => {
    const wrapper = await mountCanticle('benedicite');
    // "Glorify the Lord, all you works of the Lord"
    expect(pictures(wrapper)).toEqual(['67']);
    await wrapper.findAll('[role="radio"]')[1].trigger('click');
    // "O all ye works of the Lord, bless ye the Lord"
    expect(pictures(wrapper)).toEqual(['benedicite']);
  });

  it('opens in color with one initial, a scene or a letter', async () => {
    displayState.initialStyle = 'color';
    const painted = await mountCanticle('te-deum');
    expect(painted.findAll('.painted-title img')).toHaveLength(1);
    expect(painted.find('.drop-cap').exists()).toBe(false);
    const plain = await mountCanticle('phos-hilaron');
    expect(plain.get('.painted-title img').attributes('src')).toBe(
      '/painted/letters/flowers/P.webp'
    );
    expect(plain.find('.drop-cap').exists()).toBe(false);
  });
});

describe('the engraved initials', () => {
  it('open every canticle with its first letter, in either English', () => {
    for (const { latin_name: title, texts } of library.canticles) {
      for (const [style, lines] of Object.entries(texts)) {
        const module = { title, lines, dropCaps: new Set([0]) };
        const { initial } = markEngravedInitials(module).lines[0];
        expect(initial, `${title}, ${style}`).toBeTruthy();
        expect(initials[initial].letter).toBe(lines[0].content[0]);
      }
    }
  });

  it('are there for each psalm and each section of Psalm 119', () => {
    const names = Object.keys(initials);
    const psalms = names.filter((name) => /^\d+$/.test(name)).map(Number);
    expect(psalms).toEqual(Array.from({ length: 150 }, (_, i) => i + 1));
    expect(names.filter((name) => name.startsWith('119-'))).toHaveLength(21);
  });

  it('have a picture for each one listed, and no others', () => {
    const files = readdirSync(FOLDER).map((name) => name.replace('.webp', ''));
    expect(files.sort()).toEqual(Object.keys(initials).sort());
    expect(Object.keys(crops).sort()).toEqual(Object.keys(initials).sort());
  });

  it('are described as they are', () => {
    for (const [name, initial] of Object.entries(initials)) {
      const { letter, opens, scene, page, leaf, book, width, height } = initial;
      const { top = 0.1 } = initial;
      expect(top >= 0.1 && top < 0.6, name).toBe(true);
      expect(letter, name).toMatch(/^[A-Z]$/);
      expect(opens, name).toMatch(/\S/);
      expect(scene, name).toMatch(/\S.*[^.\s]$/);
      expect({ leaf, book }, name).toEqual({
        leaf: crops[name].leaf,
        book: crops[name].book,
      });
      // The scan of 1843 numbers its leaves 35 ahead of the book's pages.
      if (!book) expect(leaf - page, name).toBe(35);
      // The size that a lossless WebP file gives for its picture
      const bits = readFileSync(`${FOLDER}/${name}.webp`).readUInt32LE(21);
      expect([width, height], name).toEqual([
        (bits & 0x3fff) + 1,
        ((bits >> 14) & 0x3fff) + 1,
      ]);
    }
  });
});
