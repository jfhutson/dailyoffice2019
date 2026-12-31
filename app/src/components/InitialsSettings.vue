<!--
  The Initials setting: whether texts open with large letters, and of which
  kind. Each kind shows the same three letters as an example (one that opens a
  prayer with a picture, one that opens other texts, and a small one) and says
  where its letters come from. Off, nothing of them is downloaded.
-->
<template>
  <section class="initials">
    <div class="initials__head">
      <div>
        <h3 class="initials__label">Initials</h3>
        <p class="initials__hint">
          Open each psalm, canticle, reading and prayer with a large letter, as
          in old prayer books.
        </p>
      </div>
      <UiSwitch
        :model-value="state.dropCaps"
        label="Show initials"
        @update:model-value="setDropCaps"
      />
    </div>
    <div
      v-if="state.dropCaps"
      class="initials__styles"
      role="radiogroup"
      aria-label="Style of initials"
    >
      <div
        v-for="style in STYLES"
        :key="style.value"
        class="initials__card"
        :class="{ 'is-selected': style.value === state.initialStyle }"
      >
        <button
          type="button"
          role="radio"
          class="initials__choice"
          :aria-checked="style.value === state.initialStyle ? 'true' : 'false'"
          :aria-describedby="`initials-${style.value}`"
          @click="setInitialStyle(style.value)"
        >
          <span
            class="initials__example"
            :class="`initials__example--${style.value}`"
            aria-hidden="true"
          >
            <template v-for="(letter, index) in style.letters" :key="index">
              <img
                v-if="letter.picture"
                class="initials__picture"
                :src="`${base}${letter.picture}`"
                alt=""
              />
              <span v-else :class="`initials__${letter.font}`">{{
                letter.text
              }}</span>
            </template>
          </span>
          <span class="initials__name">{{ style.label }}</span>
        </button>
        <p :id="`initials-${style.value}`" class="initials__origin">
          {{ style.origin }}
          <span class="initials__sources"
            >See
            <template v-for="(source, index) in style.sources" :key="source.url"
              ><template v-if="index">{{
                index === style.sources.length - 1 ? ' and ' : ', '
              }}</template
              ><a :href="source.url" target="_blank" rel="noopener">{{
                source.name
              }}</a></template
            >.</span
          >
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import {
  displayState as state,
  setDropCaps,
  setInitialStyle,
} from '@/helpers/displayPreferences';

const base = import.meta.env.BASE_URL;

const JUNICODE = {
  name: 'Junicode',
  url: 'https://github.com/psb1558/Junicode-font',
};

const STYLES = [
  {
    value: 'color',
    label: 'Painted',
    letters: [
      { picture: 'painted/prayers/our-father.webp' },
      { picture: 'painted/letters/flowers/A.webp' },
      { picture: 'painted/letters/gold/G.webp' },
    ],
    origin:
      'Psalms, canticles, the best-known prayers and some lessons open with ' +
      'small scenes from manuscripts of the 13th to the 16th century, most of ' +
      'them from the Lewis Psalter, painted in Paris in about 1220 to 1245. All other texts ' +
      'have flowers or gold letters from an alphabet book of the 16th century, ' +
      'perhaps also from Paris, that may have been a painter’s model.',
    sources: [
      {
        name: 'the psalter',
        url: 'https://openn.library.upenn.edu/Data/0023/html/lewis_e_185.html',
      },
      {
        name: 'the alphabet book',
        url: 'https://www.thedigitalwalters.org/Data/WaltersManuscripts/html/W200/description.html',
      },
    ],
  },
  {
    value: 'woodcut',
    label: 'Woodcuts',
    letters: [
      { font: 'woodcut', text: 'O' },
      { font: 'woodcut', text: 'A' },
      { font: 'lombardic', text: 'G' },
    ],
    origin:
      'Red letters among flowers, cut in wood for books printed in the early ' +
      '16th century. Henry Shaw copied them for his Alphabets, Numerals and ' +
      'Devices of the Middle Ages (London, 1843). Shorter texts have plain red ' +
      'capitals in the Lombardic style of medieval scribes, from the typeface ' +
      'Junicode.',
    sources: [
      {
        name: 'Shaw’s book',
        url: 'https://archive.org/details/alphabetsnumeral00shaw',
      },
      JUNICODE,
    ],
  },
  {
    value: 'black',
    label: 'Engraved',
    letters: [
      { picture: 'engraved-initials/our-father.webp' },
      { picture: 'engraved-initials/thanksgiving.webp' },
      { font: 'lombardic', text: 'G' },
    ],
    origin:
      'Psalms, canticles, prayers and opening sentences open with scenes from ' +
      'the Illustrated Book of Common Prayer (New York, 1843), many of them ' +
      'engraved for the same words. All other texts have plain black capitals ' +
      'in the Lombardic style of medieval scribes, from the typeface Junicode.',
    sources: [
      {
        name: 'the prayer book',
        url: 'https://archive.org/details/illustratedbooko00prot',
      },
      JUNICODE,
    ],
  },
];
</script>

<style scoped>
.initials__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
}

.initials__label {
  font-size: var(--text-md);
  font-weight: 400;
  font-variant-caps: all-small-caps;
  letter-spacing: 0.1em;
  color: var(--ink);
}

.initials__hint {
  margin-top: var(--space-1);
  font-size: var(--text-sm);
  color: var(--ink-soft);
  line-height: 1.35;
}

.initials__styles {
  display: grid;
  gap: var(--space-2);
  margin-top: var(--space-3);
}

.initials__card {
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  background-color: var(--paper-raised);
  transition:
    border-color var(--duration) var(--ease),
    box-shadow var(--duration) var(--ease);
}

.initials__card:hover {
  border-color: var(--rule-strong);
}

.initials__card.is-selected {
  border-color: var(--accent);
  box-shadow: inset 0 0 0 1px var(--accent);
}

.initials__choice {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2) var(--space-4);
  width: 100%;
  padding: var(--space-3) var(--space-3) var(--space-2);
  border-radius: var(--radius);
  text-align: left;
}

.initials__choice:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}

.initials__example {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: 4rem;
  color: var(--season-red);
}

.initials__example--black {
  color: var(--ink);
}

.initials__picture {
  width: auto;
  height: 4rem;
}

.initials__picture:last-child {
  height: 2.75rem;
}

/* As on the page (book.css), engravings are light ink on a dark page. */
:root.dark .initials__example--black .initials__picture {
  filter: brightness(0) invert(0.9);
}

/* The woodcut's block reaches from the baseline to seven tenths of its size. */
.initials__woodcut {
  font-size: 5.4rem;
  font-family: 'Shaw Woodcut', var(--font-reading);
  line-height: 0.75;
}

.initials__lombardic {
  font-size: 3.6rem;
  font-family: 'Junicode Lombardic', var(--font-reading);
  line-height: 0.75;
}

.initials__name {
  font-size: var(--text-md);
  color: var(--ink);
}

.initials__origin {
  padding: 0 var(--space-3) var(--space-3);
  font-size: var(--text-sm);
  color: var(--ink-soft);
  line-height: 1.35;
}

.initials__origin a {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 0.15em;
}
</style>
