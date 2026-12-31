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
const EUCHARIST = '1979 Eucharistic Lectionary';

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
async function page(params, settings = ON, more = []) {
  const lectionary = settings === ON ? NAME : null;
  const services = [
    service('Morning Prayer', 'daily_office', lectionary),
    service('Evening Prayer', 'daily_office', lectionary),
    service('Andrew the Apostle', 'mass', lectionary && EUCHARIST),
    ...more,
  ];
  wrapper = shallowMount(Readings, {
    global: {
      stubs: {
        RouterLink: true,
        UiDisclosure: true,
        UiIcon: true,
        ReadingsSource: false,
      },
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
  it('names the lectionary of the Office and of the Eucharist', async () => {
    await page({ service: 'morning_prayer' });
    expect(wrapper.find('.readings-lectionary').text()).toBe(NAME);
    wrapper.unmount();
    await page({ service: 'holy_eucharist' });
    expect(wrapper.vm.service).toBe('Andrew the Apostle');
    expect(wrapper.find('.readings-lectionary').text()).toBe(EUCHARIST);
  });

  it('names the 2019 lectionary too', async () => {
    await page({ service: 'morning_prayer' }, {});
    expect(wrapper.find('.readings-lectionary').text()).toContain(
      'BCP 2019 Daily Office Lectionary'
    );
  });

  it('opens the only service where the address asks for a second', async () => {
    await page({ service: 'evening_prayer', position: '1' });
    expect(wrapper.vm.notFound).toBe(false);
    expect(wrapper.vm.service).toBe('Evening Prayer');
  });

  it.each(['morning_prayer', 'holy_eucharist'])(
    'asks for the audio of the same lectionary: %s',
    async (service) => {
      await page({ service });
      await vi.waitFor(() => expect(fetchAudioTrack).toHaveBeenCalled());
      const url = fetchAudioTrack.mock.lastCall[1];
      expect(url).toContain(`/readings_audio/${service}/2026-11-30?`);
      expect(url).toContain('morning_evening_prayer_lectionary=1979-2');
    }
  );
});

describe('Readings at Midday Prayer', () => {
  const MIDDAY = { ...ON, midday_prayer_lectionary: '1979-supplement' };
  const midday = service('Midday Prayer', 'daily_office', 'Supplementary');
  const tabs = () => wrapper.vm.serviceGroups.map(({ short }) => short);

  it('has a tab between Morning and Evening Prayer, if the server sends it', async () => {
    await page({ service: 'midday_prayer' }, MIDDAY, [midday]);
    expect(tabs()).toEqual(['Morning', 'Midday', 'Evening', 'Eucharist']);
    expect(wrapper.vm.currentGroup).toBe('midday_prayer');
    await vi.waitFor(() => expect(fetchAudioTrack).toHaveBeenCalled());
    const url = fetchAudioTrack.mock.lastCall[1];
    expect(url).toContain('/readings_audio/midday_prayer/2026-11-30?');
    expect(url).toContain('midday_prayer_lectionary=1979-supplement');
  });

  it('shows Morning Prayer where no Midday lectionary is chosen', async () => {
    await page({ service: 'midday_prayer' }, {});
    expect(tabs()).toEqual(['Morning', 'Evening', 'Eucharist']);
    expect(wrapper.vm.notFound).toBe(false);
    expect(wrapper.vm.service).toBe('Morning Prayer');
  });
});

describe('lectionaryParams', () => {
  it('names the choices for Midday Prayer', () => {
    const midday = {
      alternative_lectionaries: 'on',
      midday_prayer_lectionary: 'aelfric-week',
      midday_prayer_psalms: 'aelfric',
    };
    expect(
      lectionaryParams({ ...midday, morning_evening_prayer_lectionary: '2019' })
    ).toEqual(midday);
  });

  it('names a lectionary only when another than the 2019 is chosen', () => {
    expect(lectionaryParams({ ...ON, psalter: '60' })).toEqual(ON);
    const eucharist = { lectionary: 'mass-readings' };
    expect(lectionaryParams(eucharist)).toEqual(eucharist);
    expect(lectionaryParams({ ...ON, ...eucharist })).toEqual({
      ...ON,
      ...eucharist,
    });
    for (const settings of [
      undefined,
      {},
      { lectionary: 'daily-office-readings' },
      { ...ON, alternative_lectionaries: 'off' },
      { ...ON, morning_evening_prayer_lectionary: '2019' },
      { alternative_lectionaries: 'on' },
    ])
      expect(lectionaryParams(settings)).toEqual({});
  });
});
