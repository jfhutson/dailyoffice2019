/*
  Settings kept on this device (helpers/displayPreferences.js) that change how
  the services are prayed or heard, so they belong beside the API's settings,
  not under Display; SETTING_TABS (settingsUiMetadata.js) places them. In the
  shape of the API's settings, with `save` to keep the reader's choice: they
  never reach the API, so they need no connection. `restore` is for a setting
  with more to put back than its default. As with the API's settings,
  the first option is the default.
*/
import {
  displayState,
  setAudioEnabled,
  setChantMode,
  setPsalmArgumenta,
  setSignOfTheCross,
  setSignOfTheCrossPlaces,
} from '@/helpers/displayPreferences';
import { setSundayHolyDays, sundayHolyDays } from '@/helpers/feastChoice';
import { HOURS_SETTING, hoursState, setEightHours } from '@/helpers/hours';
import {
  HYMN_BOOK_URL,
  HYMN_MUSIC,
  TUNE_BOOK_URL,
  officeHymns,
  setHymnMusic,
  setShowOfficeHymns,
} from '@/helpers/officeHymns';
import { ARGUMENTA_BOOK_URL } from '@/helpers/psalmArgumenta';
import { DAILY_OFFICE, FAMILY_PRAYER } from '@/helpers/settingsUiMetadata';

const BOTH = [DAILY_OFFICE, FAMILY_PRAYER];
const OFF = { value: 'off', name: 'Off' };
const ON = { value: 'on', name: 'On' };

export const DEVICE_SETTINGS = [
  {
    ...HOURS_SETTING,
    services: [DAILY_OFFICE],
    get active() {
      return hoursState.eight ? 'eight' : 'four';
    },
    save: (value) => setEightHours(value === 'eight'),
  },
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
    name: 'psalm_argumenta',
    title: 'Psalm Argumenta',
    description: `An early or medieval summary of each psalm, beside its Latin title. From <a href="${ARGUMENTA_BOOK_URL}" target="_blank" rel="noopener noreferrer">Neale and Littledale’s Commentary on the Psalms</a>.`,
    services: BOTH,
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
      'Mark with a red ✠ the places where it is customary to sign oneself with the cross. Turn it on to choose them.',
    services: BOTH,
    keywords: ['cross', 'crossing', 'ceremonial'],
    options: [OFF, ON],
    get active() {
      return displayState.signOfTheCross ? 'on' : 'off';
    },
    save: (value) => setSignOfTheCross(value === 'on'),
    // The places chosen under it too (components/SignOfTheCrossPlaces.vue).
    restore: async () => {
      await setSignOfTheCross(false);
      await setSignOfTheCrossPlaces({});
    },
  },
  {
    name: 'office_hymns',
    title: 'Office Hymns',
    description: `Include the hymn assigned to each office by <a href="${HYMN_BOOK_URL}" target="_blank" rel="noopener noreferrer">The English Hymnal (1906)</a> where the Prayer Book allows a hymn.`,
    services: [DAILY_OFFICE],
    keywords: ['hymnal', 'sing', 'tune'],
    options: [OFF, ON],
    get active() {
      return officeHymns.show ? 'on' : 'off';
    },
    save: async (value) => setShowOfficeHymns(value === 'on'),
  },
  {
    name: 'hymn_music',
    title: 'Hymn Music',
    description: `The melody printed with each hymn, from <a href="${TUNE_BOOK_URL}" target="_blank" rel="noopener noreferrer">the edition with music</a>.`,
    services: [DAILY_OFFICE],
    keywords: ['sarum', 'gregorian', 'melody'],
    options: HYMN_MUSIC.map(({ value, label }) => ({ value, name: label })),
    get active() {
      return officeHymns.music;
    },
    save: async (value) => setHymnMusic(value),
  },
  {
    name: 'sunday_holy_days',
    title: 'Holy Days on Sundays',
    description:
      'Keep a holy day that falls on a Sunday on that Sunday, except in Advent, Lent and Easter. When this is off, the Sunday is kept and the holy day moves to Monday. The Prayer Book allows either (page 689), and you can still choose on the day itself.',
    services: BOTH,
    keywords: ['feast', 'saint', 'red letter', 'transfer', 'calendar'],
    options: [ON, OFF],
    get active() {
      return sundayHolyDays.kept ? 'on' : 'off';
    },
    save: (value) => setSundayHolyDays(value === 'on'),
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
