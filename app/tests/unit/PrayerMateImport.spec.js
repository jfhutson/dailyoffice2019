// @vitest-environment jsdom

import { flushPromises, mount } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import PrayerMateImport from '@/components/PrayerMateImport.vue';
import {
  NOTE_LIMIT,
  intercessions,
  reloadIntercessions,
} from '@/helpers/intercessions';
import {
  NOT_PRAYERMATE,
  decodeExport,
  parsePrayerMate,
} from '@/helpers/prayermate';
import UiKit from '@/ui';
import { toast } from '@/ui/feedback';

vi.mock('@/ui/feedback', () => ({
  confirm: vi.fn(() => Promise.resolve(true)),
  toast: Object.assign(vi.fn(), {
    info: vi.fn(),
    success: vi.fn(),
    warning: vi.fn(),
    error: vi.fn(),
  }),
}));

const TODAY = new Date(2026, 11, 23);
const CREATED = '2026-01-04T17:03';

const card = (fields = {}) => ({
  archived: false,
  createdDate: CREATED,
  dayOfTheWeekMask: 0,
  schedulingMode: 0,
  ...fields,
});
const subject = (name, cards = [card()], fields = {}) => ({
  name,
  createdDate: CREATED,
  cards,
  ...fields,
});
const file = (...categories) =>
  JSON.stringify({ Categories: categories, Feeds: [] });
const list = (name, subjects, fields = {}) => ({
  name,
  visible: true,
  subjects,
  ...fields,
});
const itemsIn = (...subjects) =>
  parsePrayerMate(file(list('Family', subjects)), TODAY)[0].items;

beforeEach(() => {
  window.localStorage.clear();
  reloadIntercessions();
  vi.clearAllMocks();
});

describe('reading an export', () => {
  it('makes each subject an item, with its current cards as the note', () => {
    const [item] = itemsIn(
      subject('Mom', [
        card({ text: 'Her surgery\r\non Friday' }),
        card({ text: 'Old news', archived: true }),
        card({ text: 'Peace' }),
      ])
    );
    expect(item.fields).toMatchObject({
      name: 'Mom',
      note: 'Her surgery\non Friday\n\nPeace',
      days: [],
      expires: null,
      added: '2026-01-04',
    });
  });

  it('keeps the days of the week, from the card or the subject', () => {
    const weekly = (mask) => ({ schedulingMode: 1, dayOfTheWeekMask: mask });
    const days = itemsIn(
      subject('Sunday', [card(weekly(1))]),
      subject('Not Sunday', [card(weekly(126))]),
      subject('Sunday and Friday', [card(weekly(33))]),
      // Newer exports.
      subject('Saturday', [{ text: 'Rest', archived: false }], weekly(64)),
      subject('No cards', [], weekly(2))
    ).map((item) => item.fields.days);
    expect(days).toEqual([[0], [1, 2, 3, 4, 5, 6], [0, 5], [6], [1]]);
  });

  it('keeps cards on different days apart', () => {
    const items = itemsIn(
      subject('Mom', [
        card({ text: 'Health', schedulingMode: 1, dayOfTheWeekMask: 2 }),
        card({ text: 'Work', schedulingMode: 1, dayOfTheWeekMask: 4 }),
        card({ text: 'Rest', schedulingMode: 1, dayOfTheWeekMask: 2 }),
      ])
    );
    expect(items.map(({ fields }) => [fields.note, fields.days])).toEqual([
      ['Health\n\nRest', [1]],
      ['Work', [2]],
    ]);
    expect(items[0].fields.id).not.toBe(items[1].fields.id);
  });

  it('makes dates and days of the month every day, and says so', () => {
    const items = itemsIn(
      subject('Dates', [
        card({ schedulingMode: 2, scheduledDates: '2026-12-26T00:00' }),
      ]),
      subject('Month', [
        card({ schedulingMode: 3, scheduledDaysOfMonth: [2, 3] }),
      ]),
      subject('Any day')
    );
    expect(items.map((i) => i.fields.days)).toEqual([[], [], []]);
    expect(items.map((i) => i.rescheduled)).toEqual([true, true, false]);
  });

  it('keeps an archive date to come, and leaves out what is archived', () => {
    const [found] = parsePrayerMate(
      file(
        list('Family', [
          subject('Trip', [card({ autoArchiveDate: '2026-12-23T00:00' })]),
          subject('Past', [card({ autoArchiveDate: '2026-12-22T00:00' })]),
          subject('Done', [card({ archived: true })]),
        ])
      ),
      TODAY
    );
    expect(found.items.map((i) => i.fields.name)).toEqual(['Trip']);
    expect(found.items[0].fields.expires).toBe('2026-12-23');
    expect(found.archived).toBe(2);
  });

  it("follows PrayerMate's order, and drops empty lists", () => {
    const lists = parsePrayerMate(
      file(
        list('Second', [subject('B')], { ordering: 1 }),
        list('Empty', [], { ordering: 2 }),
        list('First', [subject('A')], { ordering: 0, visible: false })
      ),
      TODAY
    );
    expect(lists.map((l) => [l.name, l.visible])).toEqual([
      ['First', false],
      ['Second', true],
    ]);
  });

  it('marks notes too long to keep, and names untitled subjects', () => {
    const [long, untitled] = itemsIn(
      subject('Long', [card({ text: 'a'.repeat(NOTE_LIMIT + 1) })]),
      subject('', [card({ text: 'Our parish\nand its rector' })])
    );
    expect(long.shortened).toBe(true);
    expect(untitled.shortened).toBe(false);
    expect(untitled.fields).toMatchObject({
      name: 'Our parish',
      note: 'and its rector',
    });
  });

  it('gives each subject the same id every time, and its own', () => {
    const ids = (text) =>
      parsePrayerMate(text, TODAY).flatMap((l) =>
        l.items.map((i) => i.fields.id)
      );
    const before = ids(
      file(list('Family', [subject('John'), subject('John')]))
    );
    expect(new Set(before).size).toBe(2);
    // Newer exports write the time in full; the list may be renamed.
    const later = ids(
      file(
        list('Relations', [
          subject('John', [card({ text: 'New' })], {
            createdDate: `${CREATED}:22.123Z`,
          }),
        ])
      )
    );
    expect(later).toEqual([before[0]]);
  });

  it('refuses other files', () => {
    for (const text of ['', 'hello', 'null', '[]', '{"items":[]}']) {
      expect(() => parsePrayerMate(text)).toThrow(NOT_PRAYERMATE);
    }
  });

  it('reads UTF-8 and UTF-16, with or without a byte order mark', () => {
    const text = file(list('Família', [subject('José')]));
    const utf16 = (bigEndian, content) => {
      const view = new DataView(new ArrayBuffer(content.length * 2));
      [...content].forEach((c, i) =>
        view.setUint16(i * 2, c.charCodeAt(0), !bigEndian)
      );
      return view.buffer;
    };
    const utf8 = (content) => new TextEncoder().encode(content);
    for (const content of [text, `\uFEFF${text}`]) {
      for (const bytes of [
        utf8(content),
        utf16(false, content),
        utf16(true, content),
      ]) {
        const [found] = parsePrayerMate(decodeExport(bytes), TODAY);
        expect(found.name).toBe('Família');
        expect(found.items[0].fields.name).toBe('José');
      }
    }
  });
});

describe('bringing prayers in', () => {
  const choose = async (wrapper, text) => {
    const input = wrapper.find('input[type="file"]');
    Object.defineProperty(input.element, 'files', {
      configurable: true,
      value: [
        {
          size: text.length,
          arrayBuffer: async () => new TextEncoder().encode(text),
        },
      ],
    });
    await input.trigger('change');
    await flushPromises();
  };
  const open = () => mount(PrayerMateImport, { global: { plugins: [UiKit] } });
  const button = (wrapper, text) =>
    wrapper.findAll('button').find((b) => b.text().includes(text));

  const EXPORT = file(
    list('Family', [
      subject('Mom', [card({ text: 'Health' })]),
      subject('Dad'),
    ]),
    list('Church', [subject('Our parish')]),
    list('Old', [subject('A neighbor')], { visible: false })
  );

  it('adds only the lists chosen, and can undo', async () => {
    const wrapper = open();
    await choose(wrapper, EXPORT);
    // Hidden lists start unticked.
    expect(
      wrapper.findAll('input[type="checkbox"]').map((c) => c.element.checked)
    ).toEqual([true, true, false]);
    expect(wrapper.text()).toContain('hidden in PrayerMate');
    expect(button(wrapper, 'Add 3 to my list')).toBeTruthy();
    expect(intercessions.items).toEqual([]);

    await wrapper.findAll('input[type="checkbox"]')[1].setValue(false);
    await wrapper.find('form').trigger('submit');
    expect(intercessions.items.map((i) => [i.name, i.note])).toEqual([
      ['Mom', 'Health'],
      ['Dad', ''],
    ]);
    expect(wrapper.text()).toContain('Added 2 from PrayerMate');

    await button(wrapper, 'Undo').trigger('click');
    expect(intercessions.items).toEqual([]);
  });

  it('adds only what is new the next time', async () => {
    const wrapper = open();
    await choose(wrapper, EXPORT);
    await wrapper.find('form').trigger('submit');
    await choose(wrapper, EXPORT);
    expect(wrapper.text()).toContain('2 already on my list');
    expect(
      button(wrapper, 'Already on my list').attributes('disabled')
    ).toBeDefined();

    await wrapper.findAll('input[type="checkbox"]')[2].setValue(true);
    await wrapper.find('form').trigger('submit');
    expect(intercessions.items.map((i) => i.name)).toEqual([
      'Mom',
      'Dad',
      'Our parish',
      'A neighbor',
    ]);
  });

  it('says when schedules change or archived prayers are left out', async () => {
    const wrapper = open();
    await choose(
      wrapper,
      file(
        list('Family', [
          subject('Month', [card({ schedulingMode: 3 })]),
          subject('Done', [card({ archived: true })]),
        ])
      )
    );
    expect(wrapper.text()).toContain('1 set for certain dates');
    expect(wrapper.text()).toContain('1 archived in PrayerMate');
  });

  it('says when the file is something else', async () => {
    const wrapper = open();
    await choose(wrapper, 'not json');
    expect(toast.error).toHaveBeenCalledWith(NOT_PRAYERMATE);
    expect(wrapper.find('form').exists()).toBe(false);
  });
});
