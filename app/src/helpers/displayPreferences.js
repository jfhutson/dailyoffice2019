/*
  Display preferences
  ===================
  Theme, text size, reading face, rubric style, the margin contents,
  whether audio controls show, whether psalms are pointed for chant, and
  whether texts open with initials (dropCaps) and in which style, whether
  verse numbers show, and whether argumenta show with the psalms. One
  reactive store shared by the header's Display panel, the Settings page, and
  the office page, so a change in one place shows everywhere at once.
  Values persist through DynamicStorage under the same keys the app has
  always used ('user-theme', 'fontSize', 'audioEnabled') plus 'readingFont',
  'rubricStyle', 'showContents', 'chantMode', 'dropCaps', 'initialStyle',
  'verseNumbers', 'signOfTheCross', 'signOfTheCrossPlaces',
  'psalmArgumenta', and 'commentaryNotes'.
*/
import { reactive } from 'vue';
import { DynamicStorage } from '@/helpers/storage';
import { refreshSeasonAccent } from '@/helpers/seasonAccent';
import { Capacitor } from '@capacitor/core';

export const THEMES = [
  { value: 'auto', label: 'Auto', icon: 'contrast', title: 'Match device' },
  { value: 'light', label: 'Light', icon: 'sun' },
  { value: 'sepia', label: 'Sepia', icon: 'book' },
  { value: 'dark', label: 'Dark', icon: 'moon' },
];

export const DEFAULT_FONT_SIZE = 24;
export const FONT_SIZES = [12, 14, 16, 18, 20, 22, 24, 26, 28, 31, 34, 38, 42];

export const READING_FONTS = [
  {
    value: 'caslon',
    label: 'Caslon',
    note: 'The 2019 Prayer Book',
    family: "'Adobe Caslon Pro', Georgia, serif",
  },
  {
    value: 'garamond',
    label: 'Garamond',
    note: 'Old style, as in the 1979 book (TEC)',
    family: "'EB Garamond', Georgia, serif",
  },
  {
    value: 'baskerville',
    label: 'Baskerville',
    note: 'Cambridge Prayer Book, 1760',
    family: "'Libre Baskerville', Baskerville, Georgia, serif",
  },
  {
    value: 'blackletter',
    label: 'Black Letter',
    note: 'The books of 1549–1662',
    family: "'Grenze Gotisch', serif",
  },
  {
    value: 'sans',
    label: 'Sans-serif',
    note: 'Gill Sans, as in Common Worship',
    family: "'Gill Sans', 'Gill Sans MT', 'Source Sans 3', sans-serif",
  },
  {
    value: 'legible',
    label: 'Hyperlegible',
    note: 'Designed for low vision',
    family: "'Atkinson Hyperlegible Next', sans-serif",
  },
];

export const RUBRIC_STYLES = [
  { value: 'italic', label: 'Italic', note: 'As in the 2019 Prayer Book' },
  // Headings, citations and all else that is not said turn red too (book.css).
  {
    value: 'red',
    label: 'Red',
    note: 'With headings, as in older Prayer Books',
  },
];

const MIRRORED_KEYS = ['user-theme', 'fontSize', 'readingFont', 'rubricStyle'];

/*
  index.html applies the theme before the app loads by reading these values
  from localStorage, where Capacitor keeps preferences on the web. Native
  apps keep them elsewhere, so mirror them there too.
*/
function mirror(key, value) {
  if (!MIRRORED_KEYS.includes(key) || !Capacitor.isNativePlatform()) return;
  try {
    window.localStorage.setItem(`CapacitorStorage.${key}`, String(value));
  } catch {
    // Storage unavailable; the app still applies preferences once loaded.
  }
}

async function save(key, value) {
  mirror(key, value);
  await DynamicStorage.setItem(key, value);
}

const THEME_VALUES = THEMES.map((t) => t.value);
const RUBRIC_VALUES = RUBRIC_STYLES.map((r) => r.value);
const INITIAL_STYLES = ['color', 'woodcut', 'black'];
const FONT_VALUES = READING_FONTS.map((f) => f.value);

export const displayState = reactive({
  theme: 'auto',
  resolvedTheme: 'light',
  fontSize: DEFAULT_FONT_SIZE,
  readingFont: 'caslon',
  rubricStyle: 'italic',
  showContents: true,
  audioEnabled: true,
  // Mark psalms for singing to plainsong tones (where they are pointed).
  chantMode: false,
  // Open each psalm, canticle, reading and prayer with an initial: painted
  // ('color'), a red woodcut, or an engraving ('black').
  dropCaps: false,
  initialStyle: 'color',
  // Verse and chapter numbers in Bible readings and psalms.
  verseNumbers: true,
  // Mark with ✠ where the sign of the cross is customarily made.
  signOfTheCross: false,
  // The places the reader has turned on or off, by key: { gloria_patri: true }.
  // The rest stay as they start (helpers/signOfTheCross.js).
  signOfTheCrossPlaces: {},
  // Show a summary beside each psalm's incipit (helpers/psalmArgumenta.js).
  // Set under Readings, not under Display (deviceSettings.js).
  psalmArgumenta: false,
  // Notes on the sources of the texts (helpers/commentaryNotes.js).
  commentaryNotes: false,
  loaded: false,
});

let systemQuery = null;

function systemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function root() {
  return typeof document === 'undefined' ? null : document.documentElement;
}

function updateThemeColorMeta() {
  if (typeof document === 'undefined' || !window.getComputedStyle) return;
  const paper = window
    .getComputedStyle(document.documentElement)
    .getPropertyValue('--paper')
    .trim();
  if (!paper) return;
  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'theme-color');
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', paper);
}

export function applyTheme() {
  const el = root();
  displayState.resolvedTheme =
    displayState.theme === 'auto' ? systemTheme() : displayState.theme;
  if (!el) return;
  el.classList.remove('light', 'sepia', 'dark');
  el.classList.add(displayState.resolvedTheme);
  refreshSeasonAccent();
  updateThemeColorMeta();
}

export function applyFontSize() {
  const el = root();
  if (!el) return;
  const size = displayState.fontSize;
  el.style.setProperty('--main-font-size', `${size}px`);
  el.style.setProperty('--main-line-height', `${Math.round(size * 1.55)}px`);
}

export function applyReadingFont() {
  const el = root();
  if (!el) return;
  if (displayState.readingFont === 'caslon') {
    delete el.dataset.readingFont;
  } else {
    el.dataset.readingFont = displayState.readingFont;
  }
}

export function applyRubricStyle() {
  const el = root();
  if (!el) return;
  if (displayState.rubricStyle === 'red') {
    el.dataset.rubrics = 'red';
  } else {
    delete el.dataset.rubrics;
  }
}

// Hidden by book.css wherever Bible text is shown: readings (Bible Gateway,
// ESV and Oremus markup), psalms in the offices and on the psalm pages.
export function applyVerseNumbers() {
  const el = root();
  if (!el) return;
  if (displayState.verseNumbers) {
    delete el.dataset.verseNumbers;
  } else {
    el.dataset.verseNumbers = 'hidden';
  }
}

export function applyInitialStyle() {
  const el = root();
  if (!el) return;
  if (displayState.initialStyle === 'black') {
    el.dataset.initials = 'black';
  } else {
    delete el.dataset.initials;
  }
}

export function applyAll() {
  applyTheme();
  applyFontSize();
  applyReadingFont();
  applyRubricStyle();
  applyInitialStyle();
  applyVerseNumbers();
}

function watchSystemTheme() {
  if (systemQuery || typeof window === 'undefined' || !window.matchMedia) {
    return;
  }
  systemQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const onChange = () => {
    if (displayState.theme === 'auto') applyTheme();
  };
  if (systemQuery.addEventListener) {
    systemQuery.addEventListener('change', onChange);
  } else {
    // Safari before 14
    systemQuery.addListener?.(onChange);
  }
}

function parseFontSize(raw) {
  const value = parseInt(raw, 10);
  if (Number.isNaN(value)) return DEFAULT_FONT_SIZE;
  return Math.min(48, Math.max(10, value));
}

// The saved { place: true or false }, without anything else.
function parsePlaces(raw) {
  try {
    return Object.fromEntries(
      Object.entries(JSON.parse(raw) || {}).filter(
        ([, on]) => typeof on === 'boolean'
      )
    );
  } catch {
    return {};
  }
}

export async function loadDisplayPreferences() {
  const [
    theme,
    fontSize,
    readingFont,
    rubricStyle,
    showContents,
    audioEnabled,
    chantMode,
    dropCaps,
    initialStyle,
    verseNumbers,
    signOfTheCross,
    signOfTheCrossPlaces,
    psalmArgumenta,
    commentaryNotes,
  ] = await Promise.all([
    DynamicStorage.getItem('user-theme'),
    DynamicStorage.getItem('fontSize'),
    DynamicStorage.getItem('readingFont'),
    DynamicStorage.getItem('rubricStyle'),
    DynamicStorage.getItem('showContents'),
    DynamicStorage.getItem('audioEnabled'),
    DynamicStorage.getItem('chantMode'),
    DynamicStorage.getItem('dropCaps'),
    DynamicStorage.getItem('initialStyle'),
    DynamicStorage.getItem('verseNumbers'),
    DynamicStorage.getItem('signOfTheCross'),
    DynamicStorage.getItem('signOfTheCrossPlaces'),
    DynamicStorage.getItem('psalmArgumenta'),
    DynamicStorage.getItem('commentaryNotes'),
  ]);
  displayState.theme = THEME_VALUES.includes(theme) ? theme : 'auto';
  displayState.fontSize = parseFontSize(fontSize ?? DEFAULT_FONT_SIZE);
  displayState.readingFont = FONT_VALUES.includes(readingFont)
    ? readingFont
    : 'caslon';
  displayState.rubricStyle = RUBRIC_VALUES.includes(rubricStyle)
    ? rubricStyle
    : 'italic';
  displayState.showContents = showContents !== 'false';
  displayState.audioEnabled = !(
    audioEnabled === 'false' || audioEnabled === false
  );
  displayState.chantMode = chantMode === 'true' || chantMode === true;
  displayState.dropCaps = dropCaps === 'true' || dropCaps === true;
  displayState.initialStyle = INITIAL_STYLES.includes(initialStyle)
    ? initialStyle
    : 'color';
  displayState.verseNumbers = !(
    verseNumbers === 'false' || verseNumbers === false
  );
  displayState.signOfTheCross =
    signOfTheCross === 'true' || signOfTheCross === true;
  displayState.signOfTheCrossPlaces = parsePlaces(signOfTheCrossPlaces);
  displayState.psalmArgumenta =
    psalmArgumenta === 'true' || psalmArgumenta === true;
  displayState.commentaryNotes =
    commentaryNotes === 'true' || commentaryNotes === true;
  displayState.loaded = true;
  mirror('user-theme', displayState.theme);
  mirror('fontSize', displayState.fontSize);
  mirror('readingFont', displayState.readingFont);
  mirror('rubricStyle', displayState.rubricStyle);
  watchSystemTheme();
  applyAll();
  return displayState;
}

export async function setTheme(theme) {
  if (!THEME_VALUES.includes(theme)) return;
  displayState.theme = theme;
  applyTheme();
  await save('user-theme', theme);
}

export async function setFontSize(size) {
  displayState.fontSize = parseFontSize(size);
  applyFontSize();
  await save('fontSize', String(displayState.fontSize));
}

/** Move one notch along FONT_SIZES (direction is +1 or -1). */
export function nextFontSize(current, direction) {
  if (direction > 0) {
    return FONT_SIZES.find((s) => s > current) ?? current;
  }
  return [...FONT_SIZES].reverse().find((s) => s < current) ?? current;
}

export async function stepFontSize(direction) {
  await setFontSize(nextFontSize(displayState.fontSize, direction));
}

export function fontSizePercent(size = displayState.fontSize) {
  return Math.round((size / DEFAULT_FONT_SIZE) * 100);
}

export async function setReadingFont(font) {
  if (!FONT_VALUES.includes(font)) return;
  displayState.readingFont = font;
  applyReadingFont();
  await save('readingFont', font);
}

export async function setRubricStyle(style) {
  if (!RUBRIC_VALUES.includes(style)) return;
  displayState.rubricStyle = style;
  applyRubricStyle();
  await save('rubricStyle', style);
}

/** The list of an office's sections: in the margin, or behind a button. */
export async function setShowContents(show) {
  displayState.showContents = Boolean(show);
  await DynamicStorage.setItem(
    'showContents',
    displayState.showContents ? 'true' : 'false'
  );
}

export async function setAudioEnabled(enabled) {
  displayState.audioEnabled = Boolean(enabled);
  await DynamicStorage.setItem(
    'audioEnabled',
    displayState.audioEnabled ? 'true' : 'false'
  );
}

/** Point psalms for singing to plainsong tones. */
export async function setChantMode(enabled) {
  displayState.chantMode = Boolean(enabled);
  await DynamicStorage.setItem(
    'chantMode',
    displayState.chantMode ? 'true' : 'false'
  );
}

/** Open psalms, readings and prayers with initials: the Initials setting. */
export async function setDropCaps(enabled) {
  displayState.dropCaps = Boolean(enabled);
  await DynamicStorage.setItem(
    'dropCaps',
    displayState.dropCaps ? 'true' : 'false'
  );
}

/** Show painted initials ('color'), woodcuts, or engravings ('black'). */
export async function setInitialStyle(style) {
  if (!INITIAL_STYLES.includes(style)) return;
  displayState.initialStyle = style;
  applyInitialStyle();
  await DynamicStorage.setItem('initialStyle', style);
}

/** Show or hide verse and chapter numbers in Bible readings and psalms. */
export async function setVerseNumbers(show) {
  displayState.verseNumbers = Boolean(show);
  applyVerseNumbers();
  await DynamicStorage.setItem(
    'verseNumbers',
    displayState.verseNumbers ? 'true' : 'false'
  );
}

/** Mark with ✠ where the sign of the cross is customarily made. */
export async function setSignOfTheCross(enabled) {
  displayState.signOfTheCross = Boolean(enabled);
  await DynamicStorage.setItem(
    'signOfTheCross',
    displayState.signOfTheCross ? 'true' : 'false'
  );
}

/** The places turned on or off for it; {} for the usual ones. */
export async function setSignOfTheCrossPlaces(places) {
  displayState.signOfTheCrossPlaces = { ...places };
  await DynamicStorage.setItem(
    'signOfTheCrossPlaces',
    JSON.stringify(displayState.signOfTheCrossPlaces)
  );
}

/** Show or hide the argumenta beside the psalms' incipits. */
export async function setPsalmArgumenta(enabled) {
  displayState.psalmArgumenta = Boolean(enabled);
  await DynamicStorage.setItem(
    'psalmArgumenta',
    displayState.psalmArgumenta ? 'true' : 'false'
  );
}

/** Show notes on where the texts of the office come from. */
export async function setCommentaryNotes(enabled) {
  displayState.commentaryNotes = Boolean(enabled);
  await DynamicStorage.setItem(
    'commentaryNotes',
    displayState.commentaryNotes ? 'true' : 'false'
  );
}

// Audio, chant, the sign of the cross and the argumenta are reset with the
// tabs they are under (helpers/deviceSettings.js).
export async function resetDisplayPreferences() {
  await Promise.all([
    setTheme('auto'),
    setFontSize(DEFAULT_FONT_SIZE),
    setReadingFont('caslon'),
    setRubricStyle('italic'),
    setShowContents(true),
    setDropCaps(false),
    setInitialStyle('color'),
    setVerseNumbers(true),
    setCommentaryNotes(false),
  ]);
}
