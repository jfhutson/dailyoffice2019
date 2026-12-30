// @vitest-environment jsdom

import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { nextTick } from 'vue';

import OfficeLines from '@/components/OfficeLines.vue';
import { COMMENTARY_NOTES, WORKS } from '@/data/commentaryNotes';
import { notesForModules } from '@/helpers/commentaryNotes';
import { displayState } from '@/helpers/displayPreferences';
import { noteOffsets, noteWidth } from '@/helpers/noteMargin';

const line = (content, line_type = 'congregation') => ({ content, line_type });
const module = (name, ...lines) => ({ name, lines });
const ids = (modules) =>
  notesForModules(modules).map((notes) =>
    Object.fromEntries(Object.entries(notes).map(([i, n]) => [i, n.id]))
  );

describe('commentary notes', () => {
  it('finds a text in contemporary and in traditional language', () => {
    for (const words of [
      'We praise you, O God; we acclaim you as Lord; *',
      'We praise thee, O God; we acknowledge thee to be the Lord. *',
    ]) {
      expect(
        ids([module('First Canticle', line('TE DEUM', 'heading'), line(words))])
      ).toEqual([{ 1: 'te-deum' }]);
    }
  });

  it('gives a changing text the note of its section, unless it has its own', () => {
    const day = (words) => [
      module(
        'Collect(s) of the Day',
        line('Collect of the Day', 'heading'),
        line(words, 'leader')
      ),
    ];
    expect(ids(day('Almighty God, give us grace'))).toEqual([
      { 1: 'collect-of-the-day' },
    ]);
    expect(ids(day('Stir up your power, O Lord, and come'))).toEqual([
      { 1: 'advent-4' },
    ]);
  });

  it('shows each note once, and none for headings or rubrics', () => {
    const grace = 'The grace of our Lord Jesus Christ, and the love of God';
    expect(
      ids([
        module('One', line(grace, 'rubric'), line(grace)),
        module('Two', line(grace)),
      ])
    ).toEqual([{ 1: 'the-grace' }, {}]);
  });

  it('has complete notes', () => {
    expect(new Set(COMMENTARY_NOTES.map((n) => n.id)).size).toBe(
      COMMENTARY_NOTES.length
    );
    for (const note of COMMENTARY_NOTES) {
      expect(note.title && note.source && note.text, note.id).toBeTruthy();
      expect(note.text.split(' ').length, note.id).toBeLessThanOrEqual(60);
      expect(note.works.length, note.id).toBeGreaterThan(0);
      expect(
        note.works.every((key) => WORKS[key]),
        note.id
      ).toBe(true);
      for (const words of note.opens || []) {
        expect(words).toMatch(/^[a-z ]+$/);
      }
    }
  });
});

describe('the place of a note', () => {
  it('uses the margin only when it is wide enough', () => {
    expect(noteWidth(1082, 1440)).toBe(300);
    expect(noteWidth(1100, 1400)).toBe(244);
    expect(noteWidth(962, 1200)).toBe(0);
  });

  it('moves a note down that would run into the one above', () => {
    expect(
      noteOffsets([
        { top: 0, height: 100 },
        { top: 50, height: 100 },
        { top: 400, height: 50 },
      ])
    ).toEqual([0, 70, 0]);
  });
});

describe('notes in the office', () => {
  const modules = [
    module(
      'Preces',
      line('The Preces', 'heading'),
      line('Speaker', 'speaker'),
      line('O Lord, open our lips;', 'leader_dialogue')
    ),
  ];
  let wrapper;
  beforeEach(() => {
    displayState.commentaryNotes = true;
  });
  afterEach(() => {
    wrapper?.unmount();
    displayState.commentaryNotes = false;
  });

  it('opens and closes a note above its text', async () => {
    wrapper = mount(OfficeLines, { props: { modules, commentary: true } });
    await nextTick();
    const button = wrapper.get('button');
    expect(button.attributes('aria-label')).toBe('Note: The preces');
    expect(wrapper.find('aside').exists()).toBe(false);
    await button.trigger('click');
    expect(button.attributes('aria-expanded')).toBe('true');
    expect(wrapper.get('aside').text()).toContain('Psalms 51:15');
    await button.trigger('click');
    expect(wrapper.find('aside').exists()).toBe(false);
  });

  it('shows none in the book view, or when they are off', async () => {
    wrapper = mount(OfficeLines, { props: { modules } });
    expect(wrapper.find('.office-note').exists()).toBe(false);
    await wrapper.setProps({ commentary: true });
    expect(wrapper.find('.office-note').exists()).toBe(true);
    displayState.commentaryNotes = false;
    await nextTick();
    expect(wrapper.find('.office-note').exists()).toBe(false);
  });
});
