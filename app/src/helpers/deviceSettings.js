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
  setPsalmArgumenta,
  setSignOfTheCross,
} from '@/helpers/displayPreferences';
import {
  HYMN_BOOK_URL,
  TUNE_BOOK_URL,
  officeHymns,
  setShowOfficeHymns,
} from '@/helpers/officeHymns';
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
    name: 'psalm_argumenta',
    title: 'Psalm Argumenta',
    description:
      'An early or medieval summary of each psalm, beside its Latin title. From Neale and Littledale’s Commentary on the Psalms.',
    site_name: ALL_SERVICES,
    category: 'Readings',
    setting_type: 2,
    order: 1001,
    keywords: ['argumentum', 'thomasius', 'incipit', 'latin'],
    options: [OFF, ON],
    get active() {
      return displayState.psalmArgumenta ? 'on' : 'off';
    },
    save: (value) => setPsalmArgumenta(value === 'on'),
  },
  {
    name: 'sign_of_the_cross',
    title: 'Sign of the Cross',
    description:
      'Mark with a red ✠ the places where Anglicans customarily sign themselves with the cross: the opening sentence and versicles, the absolution, the Gospel canticles, the resurrection of the body in the Creed, and Compline’s blessing.',
    site_name: ALL_SERVICES,
    category: 'Prayer',
    setting_type: 2,
    order: 1000,
    keywords: ['cross', 'crossing', 'ceremonial'],
    options: [OFF, ON],
    get active() {
      return displayState.signOfTheCross ? 'on' : 'off';
    },
    save: (value) => setSignOfTheCross(value === 'on'),
  },
  {
    name: 'office_hymns',
    title: 'Office Hymns',
    description: `Print the words of the day’s office hymn from <a href="${HYMN_BOOK_URL}" target="_blank" rel="noopener noreferrer">The English Hymnal (1906)</a> where the Prayer Book allows a hymn, in English, with their tunes, to read and to hear, from <a href="${TUNE_BOOK_URL}" target="_blank" rel="noopener noreferrer">the edition with music</a>.`,
    site_name: 'Daily Office',
    category: 'Prayer',
    setting_type: 2,
    order: 1000,
    keywords: ['hymnal', 'sing', 'tune'],
    options: [OFF, ON],
    get active() {
      return officeHymns.show ? 'on' : 'off';
    },
    save: async (value) => setShowOfficeHymns(value === 'on'),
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
