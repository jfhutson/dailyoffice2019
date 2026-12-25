// @vitest-environment jsdom

import { mount } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import DisplaySettings from '@/components/DisplaySettings.vue';
import UiKit from '@/ui';
import {
  DEFAULT_FONT_SIZE,
  displayState,
  fontSizePercent,
  loadDisplayPreferences,
  nextFontSize,
  resetDisplayPreferences,
  setChantMode,
  setVerseNumbers,
  setReadingFont,
  setRubricStyle,
  setTheme,
} from '@/helpers/displayPreferences';
import { DynamicStorage } from '@/helpers/storage';

vi.mock('@/helpers/storage', () => ({
  DynamicStorage: { getItem: vi.fn(), setItem: vi.fn() },
}));

function stubStorage(values) {
  DynamicStorage.getItem.mockImplementation(async (key) => values[key] ?? null);
}

describe('display preferences', () => {
  beforeEach(() => {
    DynamicStorage.setItem.mockReset().mockResolvedValue();
    document.documentElement.className = '';
    delete document.documentElement.dataset.readingFont;
    window.matchMedia = vi.fn().mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
    });
  });

  it('keeps stored preferences from earlier versions of the app', async () => {
    stubStorage({
      'user-theme': 'dark',
      fontSize: '30',
      audioEnabled: 'false',
    });
    await loadDisplayPreferences();
    expect(displayState.theme).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(displayState.fontSize).toBe(30);
    expect(displayState.audioEnabled).toBe(false);
    expect(displayState.readingFont).toBe('caslon');
    expect(
      document.documentElement.style.getPropertyValue('--main-font-size')
    ).toBe('30px');
  });

  it('follows the device when no theme is stored', async () => {
    stubStorage({});
    window.matchMedia.mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
    });
    await loadDisplayPreferences();
    expect(displayState.theme).toBe('auto');
    expect(displayState.resolvedTheme).toBe('dark');
  });

  it('applies sepia and a reading typeface, and saves them', async () => {
    stubStorage({});
    await loadDisplayPreferences();
    await setTheme('sepia');
    await setReadingFont('baskerville');
    expect(document.documentElement.classList.contains('sepia')).toBe(true);
    expect(document.documentElement.dataset.readingFont).toBe('baskerville');
    expect(DynamicStorage.setItem).toHaveBeenCalledWith('user-theme', 'sepia');
    expect(DynamicStorage.setItem).toHaveBeenCalledWith(
      'readingFont',
      'baskerville'
    );
    await setReadingFont('caslon');
    expect(document.documentElement.dataset.readingFont).toBeUndefined();
  });

  it('switches rubrics between italic and red, and saves the choice', async () => {
    stubStorage({ rubricStyle: 'red' });
    await loadDisplayPreferences();
    expect(displayState.rubricStyle).toBe('red');
    expect(document.documentElement.dataset.rubrics).toBe('red');
    await setRubricStyle('italic');
    expect(document.documentElement.dataset.rubrics).toBeUndefined();
    expect(DynamicStorage.setItem).toHaveBeenCalledWith(
      'rubricStyle',
      'italic'
    );
  });

  it('keeps chant pointing off unless it was turned on', async () => {
    stubStorage({});
    await loadDisplayPreferences();
    expect(displayState.chantMode).toBe(false);
    stubStorage({ chantMode: 'true' });
    await loadDisplayPreferences();
    expect(displayState.chantMode).toBe(true);
    await setChantMode(false);
    expect(displayState.chantMode).toBe(false);
    expect(DynamicStorage.setItem).toHaveBeenCalledWith('chantMode', 'false');
  });

  it('shows verse numbers unless they were turned off', async () => {
    stubStorage({});
    await loadDisplayPreferences();
    expect(displayState.verseNumbers).toBe(true);
    expect(document.documentElement.dataset.verseNumbers).toBeUndefined();
    stubStorage({ verseNumbers: 'false' });
    await loadDisplayPreferences();
    expect(displayState.verseNumbers).toBe(false);
    expect(document.documentElement.dataset.verseNumbers).toBe('hidden');
    await setVerseNumbers(true);
    expect(document.documentElement.dataset.verseNumbers).toBeUndefined();
    expect(DynamicStorage.setItem).toHaveBeenCalledWith('verseNumbers', 'true');
  });

  it('shows initials in color unless black and white was chosen', async () => {
    const { dataset } = document.documentElement;
    // As saved by earlier versions, which had no choice of style
    stubStorage({ dropCaps: 'true' });
    await loadDisplayPreferences();
    expect(displayState).toMatchObject({
      dropCaps: true,
      initialStyle: 'color',
    });
    expect(dataset.initials).toBeUndefined();
    stubStorage({ dropCaps: 'true', initialStyle: 'black' });
    await loadDisplayPreferences();
    expect(displayState.initialStyle).toBe('black');
    expect(dataset.initials).toBe('black');
    await resetDisplayPreferences();
    expect(displayState).toMatchObject({
      dropCaps: false,
      initialStyle: 'color',
    });
    expect(dataset.initials).toBeUndefined();
    stubStorage({ initialStyle: 'purple' });
    await loadDisplayPreferences();
    expect(displayState.initialStyle).toBe('color');
  });

  it('offers initials off, in black and white, and in color', async () => {
    stubStorage({});
    await loadDisplayPreferences();
    const wrapper = mount(DisplaySettings, { global: { plugins: [UiKit] } });
    const options = wrapper
      .get('[role="radiogroup"][aria-label="Initials"]')
      .findAll('[role="radio"]');
    const chosen = () =>
      options.filter((o) => o.attributes('aria-checked') === 'true');
    const choose = async (label) => {
      await options.find((o) => o.text() === label).trigger('click');
      expect(chosen().map((o) => o.text())).toEqual([label]);
      const { dropCaps, initialStyle } = displayState;
      return { dropCaps, initialStyle };
    };
    expect(options.map((o) => o.text())).toEqual([
      'Off',
      'Black and white',
      'Color',
    ]);
    expect(chosen()[0].text()).toBe('Off');
    expect(await choose('Black and white')).toEqual({
      dropCaps: true,
      initialStyle: 'black',
    });
    expect(DynamicStorage.setItem).toHaveBeenCalledWith('dropCaps', 'true');
    expect(DynamicStorage.setItem).toHaveBeenCalledWith(
      'initialStyle',
      'black'
    );
    expect(await choose('Color')).toEqual({
      dropCaps: true,
      initialStyle: 'color',
    });
    expect((await choose('Off')).dropCaps).toBe(false);
    expect(DynamicStorage.setItem).toHaveBeenCalledWith('dropCaps', 'false');
  });

  it('steps text size along fixed notches and reports it against the default', () => {
    expect(nextFontSize(DEFAULT_FONT_SIZE, 1)).toBe(26);
    expect(nextFontSize(DEFAULT_FONT_SIZE, -1)).toBe(22);
    // An old free-form size from the previous slider snaps to the next notch.
    expect(nextFontSize(25, 1)).toBe(26);
    expect(fontSizePercent(DEFAULT_FONT_SIZE)).toBe(100);
    expect(fontSizePercent(36)).toBe(150);
  });

  it('renders every theme and typeface choice', async () => {
    stubStorage({});
    await loadDisplayPreferences();
    const wrapper = mount(DisplaySettings, { global: { plugins: [UiKit] } });
    const text = wrapper.text();
    for (const label of ['Auto', 'Light', 'Sepia', 'Dark']) {
      expect(text).toContain(label);
    }
    for (const label of ['Caslon', 'Baskerville', 'Black Letter']) {
      expect(text).toContain(label);
    }
  });
});
