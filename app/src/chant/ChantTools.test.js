import { mount } from '@vue/test-utils';
import { afterEach, expect, it } from 'vitest';
import ChantTools from './ChantTools.vue';
import { choose, role } from './settings';
import UiKit from '@/ui';

afterEach(() => choose('off'));

it('turns the officiant’s and the people’s notation on and off separately', async () => {
  const view = mount(ChantTools, {
    global: {
      plugins: [UiKit],
      stubs: {
        UiSheet: { template: '<div><slot /></div>' },
        MusicOptions: true,
      },
    },
  });
  const button = (label) =>
    view.findAll('[role="group"] button').find((b) => b.text() === label);
  const pressed = () =>
    ['Officiant', 'People'].map((l) => button(l).attributes('aria-pressed'));
  const press = async (label, state, stored) => {
    await button(label).trigger('click');
    expect(pressed()).toEqual(state);
    expect(role.value).toBe(stored);
    expect(window.localStorage.getItem('officeChantRole')).toBe(stored);
  };
  expect(pressed()).toEqual(['false', 'false']);
  await press('Officiant', ['true', 'false'], 'officiant');
  await press('People', ['true', 'true'], 'leader');
  await press('Officiant', ['false', 'true'], 'book');
  await press('People', ['false', 'false'], 'off');
  view.unmount();
});
