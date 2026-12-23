// @vitest-environment jsdom

import { flushPromises, mount } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { phone, stored, listeners, plugin } = vi.hoisted(() => ({
  phone: { platform: 'ios', display: 'granted', exact: 'granted' },
  stored: {},
  listeners: {},
  plugin: {},
}));

vi.mock('@capacitor/core', () => ({
  Capacitor: {
    getPlatform: () => phone.platform,
    isNativePlatform: () => phone.platform !== 'web',
    isPluginAvailable: () => true,
  },
}));
vi.mock('@capacitor/app', () => ({
  App: {
    addListener: vi.fn(async (name, listener) => {
      listeners[name] = listener;
    }),
  },
}));
vi.mock('@capacitor/local-notifications', () => ({
  LocalNotifications: plugin,
}));
vi.mock('@/helpers/storage', () => ({
  DynamicStorage: {
    getItem: vi.fn(async (key) => stored[key] ?? null),
    setItem: vi.fn(async (key, value) => {
      stored[key] = value;
    }),
  },
}));

import RemindersPanel from '@/components/RemindersPanel.vue';
import { openPanel } from '@/helpers/panels';
import {
  allowExactTimes,
  installReminders,
  reminderPath,
  reminderState,
  reminderSummary,
  setReminderOn,
  setReminderTime,
} from '@/helpers/reminders';
import UiKit from '@/ui';

const router = { push: vi.fn(async () => {}) };

// What the phone would show, as the plugin keeps it: by number.
let scheduled;

beforeEach(async () => {
  Object.assign(phone, {
    platform: 'ios',
    display: 'granted',
    exact: 'granted',
  });
  [stored, listeners].forEach((object) =>
    Object.keys(object).forEach((key) => delete object[key])
  );
  scheduled = new Map();
  router.push.mockClear();
  Object.assign(plugin, {
    checkPermissions: vi.fn(async () => ({ display: phone.display })),
    requestPermissions: vi.fn(async () => ({ display: phone.display })),
    checkExactNotificationSetting: vi.fn(async () => {
      if (phone.platform !== 'android') throw new Error('unimplemented');
      return { exact_alarm: phone.exact };
    }),
    changeExactNotificationSetting: vi.fn(async () => {
      phone.exact = 'granted';
    }),
    createChannel: vi.fn(async () => {}),
    cancel: vi.fn(async ({ notifications }) =>
      notifications.forEach(({ id }) => scheduled.delete(id))
    ),
    schedule: vi.fn(async ({ notifications }) =>
      notifications.forEach((item) => scheduled.set(item.id, item))
    ),
    addListener: vi.fn(async (name, listener) => {
      listeners[name] = listener;
    }),
  });
  Object.assign(reminderState, { allowed: true, exact: true });
  openPanel(null);
  await installReminders(router);
  plugin.schedule.mockClear();
});

function shown() {
  return [...scheduled.values()].map(({ title, schedule }) => [
    title,
    schedule.on.hour,
    schedule.on.minute,
  ]);
}

describe('scheduling reminders', () => {
  it('schedules nothing until the reader turns one on', () => {
    expect(scheduled.size).toBe(0);
    expect(plugin.requestPermissions).not.toHaveBeenCalled();
  });

  it('repeats every day at the chosen time', async () => {
    await setReminderTime('evening', '18:05');
    await setReminderOn('evening', true);
    expect(shown()).toEqual([['Evening Prayer', 18, 5]]);
    const [notification] = scheduled.values();
    expect(notification.schedule).toEqual({
      on: { hour: 18, minute: 5, second: 0 },
      allowWhileIdle: true,
    });
    // iOS makes no sound unless one is named.
    expect(notification.sound).toBe('default');
  });

  it('moves a reminder when its time changes, and removes it when off', async () => {
    await setReminderOn('morning', true);
    await setReminderOn('night', true);
    await setReminderTime('morning', '06:15');
    expect(shown()).toEqual([
      ['Morning Prayer', 6, 15],
      ['Compline', 21, 0],
    ]);
    await setReminderOn('morning', false);
    expect(shown()).toEqual([['Compline', 21, 0]]);
  });

  it('keeps the last time chosen when they change quickly', async () => {
    await setReminderOn('morning', true);
    const delays = [30, 0];
    plugin.schedule.mockImplementation(async ({ notifications }) => {
      await new Promise((done) => setTimeout(done, delays.shift()));
      notifications.forEach((item) => scheduled.set(item.id, item));
    });
    await Promise.all([
      setReminderTime('morning', '06:00'),
      setReminderTime('morning', '06:30'),
    ]);
    expect(shown()).toEqual([['Morning Prayer', 6, 30]]);
  });

  it('ignores a time field that is empty while being edited', async () => {
    await setReminderOn('midday', true);
    await setReminderTime('midday', '');
    expect(shown()).toEqual([['Midday Prayer', 12, 0]]);
  });

  it('stays off when the phone refuses', async () => {
    phone.display = 'denied';
    expect(await setReminderOn('morning', true)).toBe(false);
    expect(reminderState.choices.morning.on).toBe(false);
    expect(scheduled.size).toBe(0);
  });

  it('schedules them again when the app starts', async () => {
    await setReminderTime('night', '22:10');
    await setReminderOn('night', true);
    scheduled.clear();
    await installReminders(router);
    expect(shown()).toEqual([['Compline', 22, 10]]);
  });

  it('starts from the defaults when what is stored is damaged', async () => {
    stored.prayerReminders = '{"night":{"on":true,"time":"25:99"},"x":1}';
    await installReminders(router);
    expect(shown()).toEqual([['Compline', 21, 0]]);
    stored.prayerReminders = 'null';
    await installReminders(router);
    expect(shown()).toEqual([]);
  });

  it('follows the reader to Family Prayer', async () => {
    stored.serviceType = 'family';
    await installReminders(router);
    await setReminderOn('night', true);
    expect(shown()).toEqual([['Family Prayer at the Close of Day', 21, 0]]);
    expect([...scheduled.values()][0].extra).toEqual({
      serviceType: 'family',
      office: 'close_of_day_prayer',
    });
  });

  it('does nothing on the website', async () => {
    phone.platform = 'web';
    plugin.checkPermissions.mockClear();
    plugin.addListener.mockClear();
    await installReminders(router);
    expect(plugin.checkPermissions).not.toHaveBeenCalled();
    expect(plugin.addListener).not.toHaveBeenCalled();
  });
});

describe('on Android', () => {
  beforeEach(async () => {
    phone.platform = 'android';
    phone.exact = 'denied';
    await installReminders(router);
  });

  it('asks for exact times only once they are allowed', async () => {
    await setReminderOn('morning', true);
    const reminder = () => [...scheduled.values()][0];
    expect(reminder().isExactNotification).toBe(false);
    expect(reminder().channelId).toBe('prayer-reminders');
    expect(reminder().sound).toBeUndefined();
    await allowExactTimes();
    expect(reminder().isExactNotification).toBe(true);
  });

  it('notices permissions changed while the app was away', async () => {
    await setReminderOn('morning', true);
    phone.display = 'denied';
    listeners.appStateChange({ isActive: true });
    await flushPromises();
    expect(reminderState.allowed).toBe(false);
    expect(reminderSummary()).toContain('turned off');
  });
});

describe('a tapped reminder', () => {
  const evening = { serviceType: 'office', office: 'evening_prayer' };
  const night = { serviceType: 'office', office: 'compline' };

  it('names the day, so an office left open from yesterday is replaced', () => {
    expect(reminderPath(evening, new Date(2026, 11, 23, 17, 30))).toBe(
      '/evening_prayer/2026/12/23'
    );
  });

  it('opens the night office of the day before after midnight', () => {
    expect(reminderPath(night, new Date(2027, 0, 1, 0, 20))).toBe(
      '/compline/2026/12/31'
    );
    expect(reminderPath(night, new Date(2027, 0, 1, 21, 0))).toBe(
      '/compline/2027/1/1'
    );
  });

  it('opens Family Prayer', () => {
    expect(
      reminderPath(
        { serviceType: 'family', office: 'close_of_day_prayer' },
        new Date(2026, 11, 23, 21)
      )
    ).toBe('/family/close_of_day_prayer/2026/12/23');
  });

  it('goes to the office, and only for a tap', () => {
    const tapped = listeners.localNotificationActionPerformed;
    tapped({ actionId: 'dismiss', notification: { extra: evening } });
    tapped({ actionId: 'tap', notification: { extra: { office: 'x' } } });
    tapped({ actionId: 'tap', notification: {} });
    expect(router.push).not.toHaveBeenCalled();
    tapped({ actionId: 'tap', notification: { extra: evening } });
    expect(router.push).toHaveBeenCalledWith(
      expect.stringMatching(/^\/evening_prayer\/\d{4}\/\d{1,2}\/\d{1,2}$/)
    );
  });
});

describe('the Prayer reminders panel', () => {
  function mountPanel() {
    return mount(RemindersPanel, {
      global: {
        plugins: [UiKit],
        stubs: { UiSheet: { template: '<div><slot /></div>' } },
      },
    });
  }

  it('turns a reminder on, then offers its time', async () => {
    const wrapper = mountPanel();
    expect(wrapper.find('input[type="time"]').exists()).toBe(false);
    await wrapper.findAll('[role="switch"]')[2].trigger('click');
    await flushPromises();
    const time = wrapper.find('input[type="time"]');
    expect(time.element.value).toBe('17:30');
    await time.setValue('17:00');
    await flushPromises();
    expect(shown()).toEqual([['Evening Prayer', 17, 0]]);
  });

  it('says what to do when the phone refuses', async () => {
    phone.display = 'denied';
    const wrapper = mountPanel();
    expect(wrapper.text()).not.toContain('Notifications are off');
    await wrapper.find('[role="switch"]').trigger('click');
    await flushPromises();
    expect(wrapper.text()).toContain('Notifications are off');
    expect(wrapper.find('[role="switch"]').attributes('aria-checked')).toBe(
      'false'
    );
  });

  it('offers exact times where Android withholds them', async () => {
    phone.platform = 'android';
    phone.exact = 'denied';
    await installReminders(router);
    const wrapper = mountPanel();
    expect(wrapper.text()).not.toContain('Allow exact times');
    await wrapper.find('[role="switch"]').trigger('click');
    await flushPromises();
    const button = wrapper
      .findAll('button')
      .find((item) => item.text() === 'Allow exact times');
    await button.trigger('click');
    await flushPromises();
    expect(wrapper.text()).not.toContain('Allow exact times');
  });

  it('is not on the website', () => {
    phone.platform = 'web';
    expect(mountPanel().find('[role="switch"]').exists()).toBe(false);
  });
});
