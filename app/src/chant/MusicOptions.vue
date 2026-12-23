<template>
  <component
    :is="embedded ? 'div' : 'details'"
    class="music-options"
    :class="{ 'music-options--embedded': embedded }"
  >
    <summary v-if="!embedded">
      Music · {{ books[p.book] }}{{ count ? ' + ' + count + ' custom' : '' }}
    </summary>
    <div class="options">
      <ChantParts />
      <label
        >Playback<select
          :value="instrument"
          @change="changeInstrument($event.target.value)"
        >
          <option value="organ">Organ</option>
          <option value="local">On-device voice</option>
        </select></label
      >
      <p v-if="instrument === 'local'">
        The voice follows the printed cues. Italics carry several notes on one
        syllable. Pitch changes keep the same tempo.
      </p>
      <label class="singalong-option">
        <span>Singalong highlighting</span>
        <input type="checkbox" v-model="p.singalong" />
      </label>
      <p>
        Bolds each word as its syllable is sung or played. Works with both the
        on-device voice and the organ.
      </p>
      <label class="singalong-option">
        <span>Common reciting note</span>
        <input type="checkbox" v-model="p.commonRecitation" />
      </label>
      <p>
        Moves every canticle and psalm tone so it starts reciting on C. A chant
        that would climb too high recites on the C an octave lower. Turn off to
        show each chant in its printed key.
      </p>
      <label
        >Canticle settings<select
          aria-label="Canticle settings"
          v-model="p.book"
          @change="p.overrides = {}"
        >
          <option v-for="(title, k) in books" :value="k" :key="k">
            {{ title }}
          </option>
        </select></label
      >
      <p>
        Historic settings use early Anglican chants where available and
        plainsong elsewhere. Changing this selection resets individual canticle
        choices.
      </p>
      <div class="radios">
        <strong>Psalms</strong
        ><label
          ><input type="radio" v-model="p.gregorian" :value="false" />
          Simple</label
        ><label
          ><input type="radio" v-model="p.gregorian" :value="true" />
          Gregorian</label
        >
      </div>
      <label v-if="p.gregorian"
        >Gregorian tone<select v-model="p.mode">
          <option value="auto">Rotate by first psalm number</option>
          <option v-for="mode in psalmModes" :key="mode" :value="mode">
            {{ catalog[mode][0] }}
          </option>
        </select></label
      >
      <details>
        <summary>Preces and responses</summary>
        <p>
          Choose each part independently. The 2019 words stay the same when you
          change music or canticle books.
        </p>
        <label v-for="[key, title, choices] in responseGroups" :key="key">
          {{ title }}
          <select
            :aria-label="title + ' setting'"
            :value="p.responses[key] || defaults[key] || 'office'"
            @change="setResponse(key, $event.target.value)"
          >
            <option value="office">
              {{ officeLabels[key] || 'Office setting' }}
            </option>
            <option v-for="(label, id) in choices" :key="id" :value="id">
              {{ label }}
            </option>
          </select>
        </label>
        <p>
          The collect tone follows the 2019 Altar Book. Its cadences follow
          punctuation and may need adjustment when spoken phrasing differs. The
          1912 Kyrie and dismissal response come from the Evangelical Lutheran
          Hymn Book. The dismissal call and Easter extensions are editorial.
          Hopkins follows the ferial service at Temple Church. The C version
          keeps a common reciting pitch. Merbecke follows the 1550 Mattins. Both
          use adapted pointing.
        </p>
        <button
          v-if="Object.keys(p.responses).length"
          type="button"
          @click="p.responses = {}"
        >
          Reset responses
        </button>
      </details>
      <details>
        <summary>Mix and match canticles</summary>
        <label
          v-for="[title, id] in songs.filter(
            ([, key]) => choices(key).length > 1
          )"
          :key="id"
          >{{ title }}
          <select
            :disabled="choices(id).length === 1"
            :aria-label="title + ' melody'"
            :value="p.overrides[id] || ''"
            @change="override(id, $event.target.value)"
          >
            <option value="">
              Default · {{ catalog[selection(id, { book: p.book })][0] }}
            </option>
            <option
              v-for="key in choices(id).filter(
                (k) =>
                  k !== selection(id, { book: p.book }) || p.overrides[id] === k
              )"
              :value="key"
              :key="key"
            >
              {{ catalog[key][0] }}
            </option>
          </select></label
        >
        <button v-if="count" type="button" @click="p.overrides = {}">
          Reset individual choices
        </button>
      </details>
      <p>
        An overline marks a line on the reciting pitch. Bold matches a tick
        below the staff. Italics join notes on one syllable. One solid underline
        joins words on one pitch. A dotted underline matches a parenthesized
        note with a dashed tick. The organ follows the same syllables as the
        voice.
      </p>
    </div>
  </component>
</template>
<script setup>
import ChantParts from './ChantParts.vue';
import { responseGroups, defaults, officeLabels } from './responses';
import { instrument, changeInstrument } from './player';
defineProps({ embedded: { type: Boolean, default: false } });
import { computed } from 'vue';
import { musicPrefs as p } from './settings';
import {
  songs,
  books,
  catalog,
  selection,
  psalmModes,
  choices,
} from './repertoire';
const count = computed(() => Object.keys(p.overrides).length);
function override(id, v) {
  if (v) p.overrides[id] = v;
  else delete p.overrides[id];
}

function setResponse(key, value) {
  if (value) p.responses[key] = value;
  else delete p.responses[key];
}
</script>
<style scoped>
.music-options {
  border: 1px solid var(--rule);
  border-radius: 1.1rem;
  font-size: var(--text-sm);
  max-width: 100%;
  color: var(--ink);
  text-align: left;
}
.music-options[open] {
  width: min(100%, 36rem);
}
.music-options--embedded {
  border: 0;
  border-radius: 0;
  max-width: none;
}
.music-options--embedded .options {
  padding: 0;
  max-height: none;
  overflow: visible;
}
summary {
  cursor: pointer;
  padding: 0.48rem 0.85rem;
}
.options {
  padding: 0 1rem 1rem;
  max-height: 62vh;
  overflow: auto;
}
.options label,
.radios {
  display: flex;
  gap: 0.45rem;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  padding: 0.35rem 0;
}
.radios {
  justify-content: flex-start;
  gap: 1rem;
}
.options p {
  margin: 0.4em 0;
  font-size: 0.93em;
  line-height: 1.45;
  color: var(--ink-soft);
}
.options details {
  border-block: 1px solid var(--rule);
}
.options details summary {
  padding-left: 0;
}
select,
button {
  font: inherit;
  background: var(--paper);
  color: var(--ink);
  border: 1px solid var(--rule);
  border-radius: 0.4em;
  padding: 0.4rem;
  max-width: 100%;
}
</style>
