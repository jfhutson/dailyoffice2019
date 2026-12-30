import { flushPromises, mount, RouterLinkStub } from '@vue/test-utils';
import { strFromU8, unzipSync } from 'fflate';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createStore } from 'vuex';
import Ebook from '../../src/views/Ebook.vue';
import {
  addIntercession,
  removeIntercession,
  setShowInOffice,
} from '../../src/helpers/intercessions';
import { DynamicStorage } from '../../src/helpers/storage';
import { ADDITIONAL_PRAYERS } from '../../src/helpers/additionalPrayersData';
import UiKit from '../../src/ui';
import { displayState } from '../../src/helpers/displayPreferences';
import { calendarMonth } from './ebookCalendar';
import { GROUPED_COLLECTS } from './occasionalPrayers.fixture';

const { getMock, pictureMock, saveMock } = vi.hoisted(() => ({
  pictureMock: vi.fn(),
  getMock: vi.fn(),
  saveMock: vi.fn().mockResolvedValue(),
}));

vi.mock('axios', () => ({ default: { get: getMock } }));
vi.mock('@/helpers/ebookPictures', () => ({
  pictureLoader: () => pictureMock,
}));
vi.mock('@/helpers/saveFile', () => ({ saveFile: saveMock }));
vi.mock('@/helpers/storage', () => ({
  DynamicStorage: {
    getItem: vi.fn().mockResolvedValue(null),
    setItem: vi.fn().mockResolvedValue(),
  },
  notifyStorageChange: vi.fn(),
}));

const OFFICE = {
  calendar_day: { primary_feast: 'A Feria' },
  modules: [
    {
      name: 'Opening Sentence',
      lines: [
        { content: 'Opening Sentence', line_type: 'heading' },
        { content: 'Grace to you and peace.', line_type: 'leader' },
      ],
    },
  ],
};

function mountPage() {
  const store = createStore({
    state: { settings: { bible_translation: 'kjv' }, availableSettings: [] },
    actions: { initializeSettings: () => {} },
  });
  return mount(Ebook, {
    global: {
      plugins: [UiKit, store],
      stubs: { RouterLink: RouterLinkStub },
    },
  });
}

// The calendar for its months, the collects, the office for anything else.
async function api(url) {
  const month = url.match(/calendar\/(\d+)-(\d+)/);
  if (month)
    return { data: await calendarMonth(Number(month[1]), Number(month[2])) };
  if (url.endsWith('/grouped_collects')) return { data: GROUPED_COLLECTS };
  return { data: OFFICE };
}

describe('the e-book page', () => {
  it('makes a quarter of the chosen offices and saves it', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 16, 12));
    getMock.mockImplementation(api);
    const wrapper = mountPage();
    await flushPromises();
    expect(wrapper.text()).toContain('the KJV for the readings');
    // The season we're in, then the next three.
    const options = wrapper.findAll('#ebook-season option');
    expect(options.map((option) => option.text())).toEqual([
      'Advent 2026 (now)',
      'Christmastide 2026–27',
      'Epiphanytide 2027',
      'Lent and Holy Week 2027',
    ]);
    expect(wrapper.text()).toContain(
      'November 29 – December 24, 2026 · 26 days'
    );
    getMock.mockClear();

    // Only Compline.
    const boxes = wrapper.findAll('input[type="checkbox"]');
    await boxes[0].setValue(false); // Morning Prayer
    await boxes[2].setValue(false); // Evening Prayer
    await boxes[3].setValue(true); // Compline
    const days = wrapper.text().match(/(\d+) offices to download/)[1];
    expect(Number(days)).toBe(26);

    await wrapper.find('form').trigger('submit');
    await vi.waitFor(() => expect(wrapper.text()).toContain('is ready'), {
      timeout: 4000,
    });
    // The Occasional Prayers, then the offices.
    expect(getMock).toHaveBeenCalledTimes(Number(days) + 1);
    expect(getMock.mock.calls[0][0]).toMatch(/\/grouped_collects$/);
    expect(getMock.mock.calls[1][0]).toContain('/office/compline/');
    expect(getMock.mock.calls[1][0]).toContain('bible_translation=kjv');

    const save = wrapper
      .findAll('button')
      .find((button) => button.text().includes('Save e-book'));
    await save.trigger('click');
    expect(saveMock).toHaveBeenCalledTimes(1);
    const [bytes, fileName, type] = saveMock.mock.calls[0];
    expect(fileName).toBe('Daily Office - Advent 2026.epub');
    expect(type).toBe('application/epub+zip');
    const files = unzipSync(bytes);
    expect(strFromU8(files.mimetype)).toBe('application/epub+zip');
    expect(
      Object.keys(files).filter((name) => name.startsWith('OEBPS/text/'))
    ).toHaveLength(Number(days) + 1);
    expect(strFromU8(files['OEBPS/text/occasional-prayers.xhtml'])).toContain(
      'Look favorably on your whole Church'
    );
    expect(strFromU8(files['OEBPS/content.opf'])).toContain(
      '<dc:title>The Daily Office: Advent 2026</dc:title>'
    );
    vi.useRealTimers();
  });

  it.each([
    ['italic', 'caslon', 'color', false],
    ['red', 'caslon', 'black', true],
    ['italic', 'blackletter', 'color', true],
  ])(
    'follows the rubrics and initials chosen under Display (%s, %s, %s)',
    async (rubricStyle, readingFont, initialStyle, red) => {
      vi.useFakeTimers({ toFake: ['Date'] });
      vi.setSystemTime(new Date(2026, 11, 16, 12));
      getMock.mockImplementation(api);
      saveMock.mockClear();
      Object.assign(displayState, { rubricStyle, readingFont, initialStyle });
      const wrapper = mountPage();
      await flushPromises();
      await wrapper.find('form').trigger('submit');
      await vi.waitFor(() => expect(wrapper.text()).toContain('is ready'), {
        timeout: 20000,
      });
      const save = wrapper
        .findAll('button')
        .find((button) => button.text().includes('Save e-book'));
      await save.trigger('click');
      const css = strFromU8(
        unzipSync(saveMock.mock.calls[0][0])['OEBPS/style.css']
      );
      expect(css.includes('/* Red rubrics */')).toBe(red);
      expect(css.includes('/* Black initials */')).toBe(
        initialStyle === 'black'
      );
      Object.assign(displayState, {
        rubricStyle: 'italic',
        readingFont: 'caslon',
        initialStyle: 'color',
      });
      vi.useRealTimers();
    },
    30000
  );

  it('says which office could not be downloaded', async () => {
    getMock.mockReset();
    getMock.mockImplementation(async (url) => {
      if (/\/calendar\/|grouped_collects/.test(url)) return api(url);
      throw new Error('Network Error');
    });
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 16, 12));
    const wrapper = mountPage();
    await vi.runAllTimersAsync();
    await flushPromises();
    await wrapper.find('form').trigger('submit');
    await vi.runAllTimersAsync();
    await flushPromises();
    vi.useRealTimers();
    expect(wrapper.text()).toMatch(
      /Couldn't download (Morning|Evening) Prayer for/
    );
    expect(wrapper.text()).toContain('Make the e-book');
  });
});

describe('my intercessions', () => {
  it.each([
    ['are ticked to go in the book', true],
    ['are not ticked when the office page hides them', false],
  ])('%s', async (_, shown) => {
    getMock.mockReset();
    getMock.mockImplementation(api);
    const mom = addIntercession({ name: 'Mom' });
    setShowInOffice(shown);
    const wrapper = mountPage();
    await flushPromises();
    const include = wrapper
      .findAll('fieldset')
      .find((fieldset) => fieldset.text().includes('Include my list'));
    expect(include.get('input').element.checked).toBe(shown);
    removeIntercession(mom.id);
    setShowInOffice(true);
  });
});

describe('the initials of the e-book', () => {
  const PSALM = {
    calendar_day: { primary_feast: 'A Feria' },
    modules: [
      {
        name: 'Psalms',
        lines: [
          { content: 'Psalm 121', line_type: 'heading' },
          { content: 'Levavi oculos', line_type: 'subheading' },
          {
            content: 'I will lift up my eyes unto the hills; *',
            line_type: 'leader',
            indented: 'hangingIndent',
            preface: 1,
          },
        ],
      },
    ],
  };

  afterEach(() => {
    Object.assign(displayState, { dropCaps: false, initialStyle: 'color' });
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it.each([
    ['Off', false, 'color', null],
    ['Painted', true, 'color', 'painted/psalms/121.webp'],
    ['Woodcuts', true, 'woodcut', null],
    ['Engraved', true, 'black', 'engraved-initials/121.webp'],
  ])('follow the setting: %s', async (_, dropCaps, initialStyle, picture) => {
    Object.assign(displayState, { dropCaps, initialStyle });
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 16, 12));
    saveMock.mockClear();
    const fetchMock = vi.fn(async () => ({ ok: false }));
    vi.stubGlobal('fetch', fetchMock);
    pictureMock.mockReset();
    pictureMock.mockImplementation(async () => ({
      href: 'images/letter.jpg',
      bytes: new Uint8Array([1]),
      mediaType: 'image/jpeg',
    }));
    getMock.mockReset();
    getMock.mockImplementation(async (url) =>
      url.includes('/office/') ? { data: PSALM } : api(url)
    );
    const wrapper = mountPage();
    await flushPromises();
    await wrapper.find('form').trigger('submit');
    await vi.waitFor(() => expect(wrapper.text()).toContain('is ready'), {
      timeout: 4000,
    });
    await wrapper
      .findAll('button')
      .find((button) => button.text().includes('Save e-book'))
      .trigger('click');
    const files = unzipSync(saveMock.mock.calls[0][0]);
    const asked = [...new Set(pictureMock.mock.calls.flat())];
    const alphabet = asked.filter((url) => url.startsWith('/painted/letters/'));
    expect(asked.filter((url) => !alphabet.includes(url))).toEqual(
      picture ? [`/${picture}`] : []
    );
    // Two painted alphabets, for the texts without a scene
    expect(alphabet).toHaveLength(
      dropCaps && initialStyle === 'color' ? 52 : 0
    );
    // The engraved style has no woodcuts.
    const fonts = fetchMock.mock.calls.flat();
    expect(fonts.some((url) => url.includes('ShawWoodcut'))).toBe(
      dropCaps && initialStyle !== 'black'
    );
    expect('OEBPS/images/letter.jpg' in files).toBe(Boolean(picture));
    const black = 'span.initial { color: inherit; }';
    expect(strFromU8(files['OEBPS/style.css']).includes(black)).toBe(
      initialStyle === 'black'
    );
  });
});

describe('the additional prayers', () => {
  it.each([
    ['are in the offices and the back of the book when they are on', 'true'],
    ['are left out when they are off', 'false'],
  ])(
    '%s',
    async (_, on) => {
      const prayer = ADDITIONAL_PRAYERS.find(
        ({ title }) => title === 'For a Retreat or Quiet Day'
      );
      const words = prayer.contemporary[0].slice(0, 40);
      const stored = {
        additionalPrayers: on,
        extraCollects: JSON.stringify({ Compline: [prayer.uuid] }),
      };
      vi.useFakeTimers({ toFake: ['Date'] });
      vi.setSystemTime(new Date(2026, 11, 16, 12));
      DynamicStorage.getItem.mockImplementation(
        async (key) => stored[key] ?? null
      );
      const prayers = {
        name: 'Prayers',
        lines: [{ content: 'Lighten our darkness', line_type: 'leader' }],
      };
      getMock.mockReset();
      getMock.mockImplementation(async (url) =>
        /calendar\/|grouped_collects/.test(url)
          ? api(url)
          : { data: { ...OFFICE, modules: [...OFFICE.modules, prayers] } }
      );
      saveMock.mockClear();
      const wrapper = mountPage();
      await flushPromises();
      const boxes = wrapper.findAll('input[type="checkbox"]');
      await boxes[0].setValue(false);
      await boxes[2].setValue(false);
      await boxes[3].setValue(true); // Compline
      await wrapper.find('form').trigger('submit');
      await vi.waitFor(() => expect(wrapper.text()).toContain('is ready'), {
        timeout: 20000,
      });
      const save = wrapper
        .findAll('button')
        .find((button) => button.text().includes('Save e-book'));
      await save.trigger('click');
      const pages = Object.entries(unzipSync(saveMock.mock.calls[0][0]))
        .filter(([name]) => name.startsWith('OEBPS/text/'))
        .map(([name, bytes]) => [name, strFromU8(bytes)]);
      const back = pages.filter(([name]) => name.includes('occasional'));
      expect(back[0][1].includes('Lightly edited by Claude')).toBe(
        on === 'true'
      );
      const offices = pages.filter(([name]) => !name.includes('occasional'));
      expect(offices).toHaveLength(26);
      for (const [name, text] of [...back, ...offices])
        expect(text.includes(words), name).toBe(on === 'true');
      DynamicStorage.getItem.mockResolvedValue(null);
      vi.useRealTimers();
    },
    30000
  );
});

describe('without the calendar', () => {
  it('says so and offers to try again', async () => {
    getMock.mockReset();
    getMock.mockRejectedValue(new Error('Network Error'));
    const wrapper = mountPage();
    await flushPromises();
    expect(wrapper.text()).toContain("Couldn't find the seasons");
    expect(
      wrapper.find('button[type="submit"]').attributes('disabled')
    ).toBeDefined();
  });
});
