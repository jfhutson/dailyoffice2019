<template>
  <div class="page ebook">
    <header class="page-header">
      <p class="eyebrow">For your e-reader</p>
      <h1 class="page-title">Make an e-book</h1>
      <p class="page-lede">
        A season of the church year, prayed with your own settings, as an EPUB
        for a Kindle or any other e-reader.
      </p>
    </header>

    <form class="ebook-form surface stack" @submit.prevent="build">
      <UiField label="Season" for-id="ebook-season" :hint="seasonHint">
        <UiSelect
          id="ebook-season"
          v-model="seasonId"
          :options="seasonOptions"
          :placeholder="seasonsLoading ? 'Finding the seasons…' : ''"
          :disabled="busy || !seasons.length"
        />
      </UiField>
      <UiAlert v-if="seasonsError" tone="error" :title="seasonsError">
        <UiButton variant="secondary" size="sm" @click="findSeasons">
          Try again
        </UiButton>
      </UiAlert>

      <fieldset
        v-for="group in groups"
        :key="group.name"
        class="ebook-prayers"
        :disabled="busy"
      >
        <legend class="section-title">{{ group.name }}</legend>
        <UiCheckbox
          v-for="choice in group.choices"
          :key="choice.key"
          v-model="chosen"
          :value="choice.key"
          :label="choice.label"
        />
      </fieldset>

      <fieldset v-if="hasIntercessions" class="ebook-prayers" :disabled="busy">
        <legend class="section-title">My intercessions</legend>
        <UiCheckbox v-model="withIntercessions" label="Include my list" />
        <p class="ebook-settings">
          Each office lists the intercessions on your list that are due on its
          day and chosen for it, as the office page does. Anyone who reads the
          book will see them.
          <router-link to="/intercessions">Edit my list</router-link>
        </p>
      </fieldset>

      <p class="ebook-settings">
        Uses your settings
        <span v-if="translation">(the {{ translation }} for the readings)</span
        >. To change them, go to
        <router-link to="/settings">Settings</router-link> first. On a day with
        a choice of feasts, the book keeps the one you chose in the app, or else
        the calendar's own. The Occasional Prayers are at the back of the book,
        linked from each office.
      </p>

      <UiAlert v-if="error" tone="error" :title="error">
        Check your connection and try again. Offices you have already opened or
        kept for offline use don't need the connection.
      </UiAlert>

      <div v-if="busy" class="ebook-progress" role="status">
        <progress :max="progress.total" :value="progress.done" />
        <p>
          {{ progressText }}
        </p>
        <UiButton variant="ghost" size="sm" @click="cancel">Cancel</UiButton>
      </div>

      <div v-else-if="book" class="ebook-ready stack">
        <UiAlert tone="success" :title="`${book.fileName} is ready`">
          {{ book.size }}, {{ book.count }} offices.
        </UiAlert>
        <div class="cluster">
          <UiButton variant="primary" icon="download" @click="save">
            Save e-book
          </UiButton>
          <UiButton variant="ghost" @click="book = null">
            Make another
          </UiButton>
        </div>
        <UiDisclosure title="Putting it on a Kindle">
          <p>
            Send the file to your Kindle with Amazon's
            <a
              href="https://www.amazon.com/sendtokindle"
              target="_blank"
              rel="noopener noreferrer"
              >Send to Kindle</a
            >
            page or app, or email it to your Kindle's address. Amazon converts
            it for the Kindle. Apple Books, Google Play Books, Kobo and most
            other readers open the EPUB as it is.
          </p>
        </UiDisclosure>
      </div>

      <div v-else class="cluster">
        <UiButton
          type="submit"
          variant="primary"
          icon="book"
          :disabled="!chosen.length || !season"
        >
          Make the e-book
        </UiButton>
        <span v-if="season" class="ebook-count">
          {{ plannedCount }} offices to download
        </span>
      </div>
    </form>
  </div>
</template>

<script setup>
import axios from 'axios';
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue';
import { useStore } from 'vuex';
import {
  OFFICE_CHOICES,
  buildEpub,
  downloadOffices,
  ebookFileName,
  loadSeasons,
  occasionalPrayersPage,
  officePage,
  planBook,
  seasonDates,
} from '@/helpers/ebook';
import { coverImage } from '@/helpers/ebookCover';
import { pictureLoader } from '@/helpers/ebookPictures';
import { loadReadingFace } from '@/helpers/ebookFonts';
import { dayUrl, extraCollectsFor, monthUrl, officeUrl } from '@/offline/urls';
import { bookFeastChoice } from '@/helpers/feastChoiceFallback';
import { withEucharistOfDay } from '@/helpers/eucharistAtMorningPrayerFallback';
import { withGloriaPatri } from '@/helpers/gloriaPatriFallback';
import { withEucharistLessons } from '@/helpers/readingLengthFallback';
import { withLectionaryOf } from '@/helpers/principalLiturgyFallback';
import { withLectionary1979 } from '@/helpers/lectionary1979Fallback';
import { withHistoricLectionaries } from '@/helpers/historicLectionariesFallback';
import { withKjvParagraphs } from '@/helpers/kjvParagraphsFallback';
import { withDailyExamen } from '@/helpers/dailyExamenFallback';
import { markSelectedPrayers } from '@/helpers/officeIntercessions';
import { withOtherIntercessions } from '@/helpers/otherIntercessionsFallback';
import { withAelfricCustomary } from '@/helpers/aelfricCustomaryFallback';
import { withAdditionalReadings } from '@/helpers/additionalReadingsFallback';
import { saveFile } from '@/helpers/saveFile';
import { DynamicStorage } from '@/helpers/storage';
import { keptAlternates } from '@/helpers/feastChoice';
import { displayState } from '@/helpers/displayPreferences';
import { intercessions, isExpired } from '@/helpers/intercessions';
import {
  addPrayersToOffice,
  showsAdditionalPrayers,
  withAdditionalPrayers,
} from '@/helpers/additionalPrayers';
import { loadOccasionalPrayers } from '@/helpers/occasionalPrayers';

// With the Initials setting or the sign of the cross on, the book embeds the
// Lombardic capitals and cross the app uses, and with woodcuts those too,
// as TrueType, the one format Kindle takes.
async function loadFont(file) {
  try {
    const response = await window.fetch(
      `${import.meta.env.BASE_URL}assets/fonts/${file}`
    );
    if (!response.ok) return null;
    return new Uint8Array(await response.arrayBuffer());
  } catch {
    return null;
  }
}

const store = useStore();

// The season we're in and the next three, so a book can be made ahead.
const seasons = ref([]);
const seasonId = ref('');
const seasonsLoading = ref(false);
const seasonsError = ref('');
const season = computed(
  () => seasons.value.find((s) => s.id === seasonId.value) || null
);
const seasonOptions = computed(() =>
  seasons.value.map((s, index) => ({
    value: s.id,
    label: index === 0 ? `${s.title} (now)` : s.title,
  }))
);
const seasonHint = computed(() =>
  season.value
    ? `${seasonDates(season.value)} · ${season.value.days.length} days`
    : ''
);

// TEST SITE ONLY (helpers/feastChoiceFallback.js): the calendar's days, by
// address, to work out what is kept on each.
const calendarDays = new Map();

async function loadMonth(year, month) {
  const { data } = await axios.get(monthUrl(year, month));
  for (const day of data) {
    const [y, m, d] = String(day.date).split('-').map(Number);
    calendarDays.set(dayUrl(new Date(y, m - 1, d)), { data: day });
  }
  return data;
}

async function findSeasons() {
  seasonsLoading.value = true;
  seasonsError.value = '';
  try {
    seasons.value = await loadSeasons({
      fetchMonth: loadMonth,
    });
    seasonId.value = seasons.value[0]?.id || '';
    if (!seasons.value.length) throw new Error('No seasons');
  } catch {
    seasonsError.value =
      "Couldn't find the seasons of the church year. Check your connection.";
  } finally {
    seasonsLoading.value = false;
  }
}

const groups = ['Daily Office', 'Family Prayer'].map((name) => ({
  name,
  choices: OFFICE_CHOICES.filter((choice) => choice.group === name),
}));
const chosen = ref(['office/morning_prayer', 'office/evening_prayer']);

// My intercessions (helpers/intercessions.js): offered when the list has an
// item still prayed for. As a book may be passed on, the reader can untick it.
// It starts as the office page does: with the list, unless it is hidden there.
const hasIntercessions = computed(() =>
  intercessions.items.some((item) => !item.answered && !isExpired(item))
);
const withIntercessions = ref(intercessions.show);

const plannedCount = computed(
  () => (season.value?.days.length || 0) * chosen.value.length
);

const translation = ref('');
const busy = ref(false);
const error = ref('');
const book = ref(null);
const progress = reactive({ done: 0, total: 0, stage: 'download' });
let controller = null;

const progressText = computed(() =>
  progress.stage === 'download'
    ? `Downloading ${progress.done} of ${progress.total} offices…`
    : 'Putting the book together…'
);

onMounted(async () => {
  findSeasons();
  await store.dispatch('initializeSettings');
  const settings = store.state.settings || {};
  translation.value = String(settings.bible_translation || 'esv').toUpperCase();
});

onBeforeUnmount(() => controller?.abort());

function megabytes(bytes) {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

async function extraCollects() {
  try {
    return JSON.parse(
      (await DynamicStorage.getItem('extraCollects')) || 'null'
    );
  } catch {
    return null;
  }
}

// First, so that every office can link to them.
async function occasionalPrayers(signal) {
  try {
    return await loadOccasionalPrayers(axios, { signal });
  } catch (cause) {
    if (signal.aborted) {
      throw new window.DOMException('Cancelled', 'AbortError');
    }
    const failure = new Error("Couldn't download the Occasional Prayers.");
    failure.cause = cause;
    throw failure;
  }
}

async function build() {
  if (!chosen.value.length || busy.value || !season.value) return;
  error.value = '';
  book.value = null;
  busy.value = true;
  controller = new window.AbortController();
  const chosenSeason = season.value;
  // A copy, so the book is made from the list as it was when started.
  const bookIntercessions =
    withIntercessions.value && hasIntercessions.value
      ? intercessions.items.map((item) => ({ ...item }))
      : null;
  // The Initials setting, one for the whole book
  const { dropCaps } = displayState;
  const blackInitials = displayState.initialStyle === 'black';
  const argumenta = displayState.psalmArgumenta;
  // The cycles of prayer are public, and go in when they are on.
  const { acnaCycle, dioceseCycle } = intercessions;
  try {
    await store.dispatch('initializeSettings');
    const settings = { ...(store.state.settings || {}) };
    const language = settings.display_language || 'english';
    const plan = planBook(chosenSeason.days, chosen.value);
    progress.done = 0;
    progress.total = plan.length;
    progress.stage = 'download';
    const signal = controller.signal;
    const bookSettings = settings;
    const collects = await extraCollects();
    const keepFeasts = bookFeastChoice(
      (url) => axios.get(url, { signal }),
      calendarDays
    );
    const morePrayers = await showsAdditionalPrayers();
    const numbered = await occasionalPrayers(signal);
    const prayers = morePrayers ? withAdditionalPrayers(numbered) : numbered;
    const loadPicture = pictureLoader();
    const pages = await downloadOffices({
      plan,
      http: axios,
      settings,
      extraCollects: collects,
      alternates: await keptAlternates(),
      // TEST SITE ONLY (helpers/lectionary1979Fallback.js,
      // helpers/kjvParagraphsFallback.js): the lectionary settings and KJV
      // paragraphs the live server doesn't have yet, as the office page does.
      transform: async (item, live) => {
        const apiUrl = import.meta.env.VITE_API_URL;
        // helpers/principalLiturgyFallback.js
        const settings =
          item.serviceType === 'office'
            ? withLectionaryOf(bookSettings, item.office, item.date)
            : bookSettings;
        const context = {
          office: item.serviceType === 'office' ? item.office : null,
          date: item.date,
          settings,
          apiUrl,
          available: store.state.availableSettings,
          get: (url) => axios.get(url, { signal }),
          officeUrl: (date, changed = {}) =>
            officeUrl({
              serviceType: item.serviceType,
              office: item.office,
              date,
              settings: { ...settings, ...changed },
              extraCollects: collects,
            }),
        };
        // helpers/readingLengthFallback.js, helpers/feastChoiceFallback.js,
        // helpers/eucharistAtMorningPrayerFallback.js
        const dayOffice = await withEucharistOfDay(
          await keepFeasts(await withEucharistLessons(live, context), context),
          context
        );
        const added = extraCollectsFor(
          item.serviceType,
          item.office,
          collects
        ).split(',');
        const marked = markSelectedPrayers(
          dayOffice?.modules,
          item.office,
          added
        );
        const data = {
          ...dayOffice,
          modules: addPrayersToOffice(
            marked,
            item.office,
            morePrayers ? added : [],
            settings.language_style
          ),
        };
        const lectionaryContext = {
          office: item.serviceType === 'office' ? item.office : null,
          date: item.date,
          settings,
          apiUrl,
          available: store.state.availableSettings,
          calendarDay: data?.calendar_day,
        };
        const lectionary1979 = await withLectionary1979(
          data?.modules,
          lectionaryContext
        );
        // helpers/historicLectionariesFallback.js
        const lectionary =
          (await withHistoricLectionaries(
            lectionary1979 || data?.modules,
            lectionaryContext
          )) || lectionary1979;
        const paragraphs =
          (await withKjvParagraphs(lectionary || data?.modules, {
            settings,
            apiUrl,
          })) || lectionary;
        // helpers/aelfricCustomaryFallback.js
        const customary =
          (await withAelfricCustomary(
            paragraphs || data?.modules,
            lectionaryContext
          )) || paragraphs;
        // helpers/gloriaPatriFallback.js
        const glorias =
          withGloriaPatri(customary || data?.modules, lectionaryContext) ||
          customary;
        // helpers/additionalReadingsFallback.js
        const additional =
          (await withAdditionalReadings(
            glorias || data?.modules,
            lectionaryContext
          )) || glorias;
        // helpers/dailyExamenFallback.js
        const modules =
          withDailyExamen(additional || data?.modules, {
            office: item.serviceType === 'office' ? item.office : null,
            settings,
            available: store.state.availableSettings,
          }) || additional;
        // helpers/otherIntercessionsFallback.js
        const shown = withOtherIntercessions(modules || data?.modules, {
          office: item.serviceType === 'office' ? item.office : null,
          settings,
        });
        return shown ? { ...data, modules: shown } : data;
      },
      // Each day opens with its saints' pictures, embedded in the book.
      pictures: loadPicture,
      // The pictures that open the texts, with Initials on.
      initials: dropCaps
        ? (file) => loadPicture(`${import.meta.env.BASE_URL}${file}`)
        : null,
      blackInitials,
      render: (item, data) =>
        officePage(item, data, undefined, {
          dropCaps,
          blackInitials,
          verseNumbers: displayState.verseNumbers,
          signOfTheCross: displayState.signOfTheCross,
          argumenta,
          intercessions: bookIntercessions,
          occasionalPrayers: true,
          cycles: { acnaCycle, dioceseCycle },
        }),
      onProgress: (done) => {
        progress.done = done;
      },
      signal,
    });
    progress.stage = 'package';
    // Let the progress text paint before the (synchronous) zip.
    await new Promise((resolve) => window.setTimeout(resolve, 30));
    const offices = OFFICE_CHOICES.filter((c) =>
      chosen.value.includes(c.key)
    ).map((c) => c.label);
    const made = new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
    const [initialsFont, woodcutFont] = await Promise.all([
      displayState.dropCaps || displayState.signOfTheCross
        ? loadFont('JunicodeLombardic.ttf')
        : null,
      displayState.dropCaps && !blackInitials
        ? loadFont('ShawWoodcut.ttf')
        : null,
    ]);
    const cover = await coverImage({
      title: 'Daily Office',
      season: chosenSeason.title,
    }).catch(() => null);
    // The typeface chosen under Display, embedded so the book keeps it.
    const readingFace = await loadReadingFace(displayState.readingFont).catch(
      () => null
    );
    const bytes = buildEpub({
      title: `The Daily Office: ${chosenSeason.title}`,
      subtitle: `${seasonDates(chosenSeason)}. From the Book of Common Prayer (2019)`,
      offices,
      note: `Made ${made} at dailyoffice2019.com with the reader's own settings (${translation.value}).`,
      pages,
      backMatter: [
        occasionalPrayersPage(prayers, undefined, {
          traditional: settings.language_style === 'traditional',
        }),
      ],
      language,
      initialsFont,
      woodcutFont,
      cover,
      readingFace,
      // Black-letter mode always has them, as in the app.
      redRubrics:
        displayState.rubricStyle === 'red' ||
        displayState.readingFont === 'blackletter',
      blackInitials,
    });
    book.value = {
      bytes,
      fileName: ebookFileName(chosenSeason),
      size: megabytes(bytes.length),
      count: pages.length,
    };
  } catch (caught) {
    if (caught?.name !== 'AbortError') {
      error.value = caught?.message || "Couldn't make the e-book.";
    }
  } finally {
    busy.value = false;
    controller = null;
  }
}

function cancel() {
  controller?.abort();
}

async function save() {
  if (!book.value) return;
  try {
    await saveFile(
      book.value.bytes,
      book.value.fileName,
      'application/epub+zip'
    );
  } catch (caught) {
    if (caught?.message !== 'Share canceled') {
      error.value = "Couldn't save the e-book.";
    }
  }
}
</script>

<style scoped>
.ebook-form {
  max-width: 34rem;
  margin: 0 auto;
  padding: var(--space-5);
}

.ebook-prayers {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  border: 0;
  margin: 0;
  padding: 0;
}

.ebook-prayers .section-title {
  margin-bottom: var(--space-1);
}

.ebook-settings,
.ebook-count {
  font-size: var(--text-sm);
  color: var(--ink-soft);
}

.ebook-progress {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  align-items: flex-start;
}

.ebook-progress progress {
  width: 100%;
  accent-color: var(--accent);
}

.ebook-progress p {
  font-size: var(--text-sm);
  color: var(--ink-soft);
}
</style>
