import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, shallowMount } from '@vue/test-utils';
import { lectionaryParams } from '@/offline/urls';
import { fetchAudioTrack } from '@/helpers/officeAudio';
import { displayState } from '@/helpers/displayPreferences';
import Readings from '@/views/Readings.vue';

vi.mock('@/helpers/officeAudio', () => ({
  fetchAudioTrack: vi.fn(async () => []),
  isWithinAudioWindow: () => true,
}));

const ON = {
  alternative_lectionaries: 'on',
  morning_evening_prayer_lectionary: '1979-2',
};
const NAME = '1979 Daily Office Lectionary';

function service(name, type, lectionary = null) {
  const lesson = {
    name: 'The First Lesson',
    citation: name,
    reading_number: 1,
  };
  return {
    name,
    type,
    lectionary,
    collects: [],
    traditional_collects: [],
    readings: [{ full: lesson, abbreviated: lesson }],
  };
}

let wrapper;
async function page(params, settings = ON) {
  const lectionary = settings === ON ? NAME : null;
  const services = [
    service('Morning Prayer', 'daily_office', lectionary),
    service('Evening Prayer', 'daily_office', lectionary),
    service('Andrew the Apostle', 'mass'),
  ];
  wrapper = shallowMount(Readings, {
    global: {
      stubs: { RouterLink: true, UiDisclosure: true, UiIcon: true },
      mocks: {
        $http: {
          get: async () => ({
            data: {
              calendarDate: { commemorations: [] },
              services: Object.fromEntries(services.map((s) => [s.name, s])),
            },
          }),
        },
        $store: {
          state: { settings, availableSettings: [] },
          dispatch: async () => {},
        },
        $route: {
          name: 'readings',
          path: '/readings',
          query: {},
          params: { year: '2026', month: '11', day: '30', ...params },
        },
        $router: { push: vi.fn(), replace: vi.fn() },
      },
    },
  });
  await flushPromises();
  await vi.waitFor(() => expect(wrapper.vm.loading).toBe(false));
  return wrapper;
}

beforeEach(() => {
  fetchAudioTrack.mockClear();
  displayState.audioEnabled = true;
});
afterEach(() => {
  wrapper?.unmount();
  displayState.audioEnabled = false;
});

describe('Readings with an alternative lectionary', () => {
  it('names the lectionary of the Office, but not on the Eucharist', async () => {
    await page({ service: 'morning_prayer' });
    expect(wrapper.find('.readings-lectionary').text()).toBe(NAME);
    wrapper.unmount();
    await page({ service: 'holy_eucharist' });
    expect(wrapper.vm.service).toBe('Andrew the Apostle');
    expect(wrapper.find('.readings-lectionary').exists()).toBe(false);
  });

  it('names nothing with the 2019 lectionary', async () => {
    await page({ service: 'morning_prayer' }, {});
    expect(wrapper.find('.readings-lectionary').exists()).toBe(false);
  });

  it('opens the only service where the address asks for a second', async () => {
    await page({ service: 'evening_prayer', position: '1' });
    expect(wrapper.vm.notFound).toBe(false);
    expect(wrapper.vm.service).toBe('Evening Prayer');
  });

  it('asks for the audio of the same lectionary', async () => {
    await page({ service: 'morning_prayer' });
    await vi.waitFor(() => expect(fetchAudioTrack).toHaveBeenCalled());
    const url = fetchAudioTrack.mock.lastCall[1];
    expect(url).toContain('/readings_audio/morning_prayer/2026-11-30?');
    expect(url).toContain('morning_evening_prayer_lectionary=1979-2');
  });
});

describe('lectionaryParams', () => {
  it('names a lectionary only when another than the 2019 is chosen', () => {
    expect(lectionaryParams({ ...ON, psalter: '60' })).toEqual(ON);
    for (const settings of [
      undefined,
      {},
      { ...ON, alternative_lectionaries: 'off' },
      { ...ON, morning_evening_prayer_lectionary: '2019' },
      { alternative_lectionaries: 'on' },
    ])
      expect(lectionaryParams(settings)).toEqual({});
  });
});
