/*
  Settings kept on this device (helpers/displayPreferences.js) that belong
  among the office settings, not under Display. In the shape of the API's
  settings, with `save` to keep the reader's choice: they never reach the API,
  so they need no connection.
*/
import { displayState, setPsalmArgumenta } from '@/helpers/displayPreferences';
import { ARGUMENTA_BOOK_URL } from '@/helpers/psalmArgumenta';

export const DEVICE_SETTINGS = [
  {
    name: 'psalm_argumenta',
    title: 'Psalm Argumenta',
    description: `An early or medieval summary of each psalm, beside its Latin title. From <a href="${ARGUMENTA_BOOK_URL}" target="_blank" rel="noopener noreferrer">Neale and Littledale’s Commentary on the Psalms</a>.`,
    site_name: 'Daily Office',
    category: 'Readings',
    setting_type: 2,
    order: 1000, // after the API's settings in its group
    keywords: ['argumentum', 'tomasi', 'thomasius', 'incipit', 'latin'],
    options: [
      { value: 'off', name: 'Off' },
      { value: 'on', name: 'On' },
    ],
    get active() {
      return displayState.psalmArgumenta ? 'on' : 'off';
    },
    save: (value) => setPsalmArgumenta(value === 'on'),
  },
];
