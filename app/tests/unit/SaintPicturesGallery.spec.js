// @vitest-environment jsdom

// TEST SITE ONLY: the gallery of all the saints' pictures.
import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import data from '@/data/saintPicturesFallback.json';
import router from '@/router';
import SaintPicturesGallery from '@/views/SaintPicturesGallery.vue';

function gallery() {
  return mount(SaintPicturesGallery, {
    global: {
      stubs: {
        RouterLink: { template: '<a><slot /></a>' },
        Ornament: true,
        UiTag: true,
        UiIcon: true,
        UiSegmented: {
          name: 'UiSegmented',
          props: ['modelValue'],
          template: '<div />',
        },
        UiInput: {
          name: 'UiInput',
          props: ['modelValue'],
          template: '<input />',
        },
        UiAlert: { template: '<div class="alert"><slot /></div>' },
      },
      mocks: { $store: { state: { settings: {} } } },
    },
  });
}

describe('the gallery of saint pictures', () => {
  it('has its own address', () => {
    expect(router.resolve('/saint-pictures').name).toBe('SaintPicturesGallery');
  });

  it('pairs each name with its own pictures', () => {
    expect(Object.values(data.byUuid)).toEqual(Object.values(data.byName));
  });

  // It draws every saint twice, which can take longer than the usual 5 seconds.
  it('shows every picture in both places', async () => {
    const wrapper = gallery();
    const count = Object.values(data.byName).flat().length;
    expect(wrapper.findAll('.commemoration__portraits img')).toHaveLength(
      count
    );
    await wrapper
      .findComponent({ name: 'UiSegmented' })
      .vm.$emit('update:modelValue', 'beside');
    expect(wrapper.findAll('.commemoration__portraits img')).toHaveLength(
      count
    );
  }, 20000);

  it('finds a picture by name, and names one that does not load', async () => {
    const wrapper = gallery();
    await wrapper
      .findComponent({ name: 'UiInput' })
      .vm.$emit('update:modelValue', 'innocents');
    expect(wrapper.findAll('.gallery > li')).toHaveLength(1);
    await wrapper.find('.gallery img').trigger('error');
    expect(wrapper.find('.alert').text()).toContain('The Holy Innocents');
  });
});
