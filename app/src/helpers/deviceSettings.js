/*
  Settings kept on this device (helpers/displayPreferences.js) that change how
  the services are prayed or heard, so they belong among the service settings,
  not under Display. In the shape of the API's settings, with `save` to keep
  the reader's choice: they never reach the API, so they need no connection.
  As with the API's settings, the first option is the default.
*/
import {
  displayState,
  setAudioEnabled,
  setChantMode,
} from '@/helpers/displayPreferences';
import { ALL_SERVICES } from '@/helpers/settingsUiMetadata';

const OFF = { value: 'off', name: 'Off' };
const ON = { value: 'on', name: 'On' };

export const DEVICE_SETTINGS = [
  {
    name: 'chant_mode',
    title: 'Pointed for Chant',
    description:
      'Mark psalms for singing to plainsong tones: a bar where the tone turns, accents underlined, preparatory notes dotted. Being tested on a few psalms.',
    site_name: ALL_SERVICES,
    category: 'Readings',
    setting_type: 2,
    order: 1000, // after the API's settings in its group
    keywords: ['chant', 'plainsong', 'sing', 'psalm tone'],
    options: [OFF, ON],
    get active() {
      return displayState.chantMode ? 'on' : 'off';
    },
    save: (value) => setChantMode(value === 'on'),
  },
  {
    name: 'audio_player',
    title: 'Audio Player',
    description:
      'Listen along with the office. Available for recent and upcoming days in English with the ESV or KJV.',
    site_name: ALL_SERVICES,
    category: 'Audio',
    setting_type: 1,
    order: 0,
    keywords: ['listen', 'headphones'],
    options: [ON, OFF],
    get active() {
      return displayState.audioEnabled ? 'on' : 'off';
    },
    save: (value) => setAudioEnabled(value === 'on'),
  },
];
