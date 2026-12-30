/*
  Settings kept on this device (helpers/displayPreferences.js) that change how
  the services are prayed or heard, so they belong beside the API's settings,
  not under Display; SETTING_TABS (settingsUiMetadata.js) places them. In the
  shape of the API's settings, with `save` to keep the reader's choice: they
  never reach the API, so they need no connection. As with the API's settings,
  the first option is the default.
*/
import {
  displayState,
  setAudioEnabled,
  setChantMode,
} from '@/helpers/displayPreferences';
import { DAILY_OFFICE, FAMILY_PRAYER } from '@/helpers/settingsUiMetadata';

const BOTH = [DAILY_OFFICE, FAMILY_PRAYER];
const OFF = { value: 'off', name: 'Off' };
const ON = { value: 'on', name: 'On' };

export const DEVICE_SETTINGS = [
  {
    name: 'chant_mode',
    title: 'Pointed for Chant',
    description:
      'Mark psalms for singing to plainsong tones: a bar where the tone turns, accents underlined, preparatory notes dotted. Being tested on a few psalms.',
    services: BOTH,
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
    services: BOTH,
    keywords: ['listen', 'headphones'],
    options: [ON, OFF],
    get active() {
      return displayState.audioEnabled ? 'on' : 'off';
    },
    save: (value) => setAudioEnabled(value === 'on'),
  },
];
