<template>
  <details class="parts">
    <summary>
      What to chant ·
      {{ count === parts.length ? 'All parts' : count + ' of ' + parts.length }}
    </summary>
    <p>Unchecked parts keep their words. Your melody choices are saved.</p>
    <div class="buttons">
      <button type="button" @click="prefs.disabled = []">All on</button
      ><button type="button" @click="prefs.disabled = parts.map(([id]) => id)">
        All off
      </button>
    </div>
    <template v-for="[name, items] in sections" :key="name">
      <details v-if="name === 'Canticles'">
        <summary>
          Canticles · {{ items.filter(([id]) => enabled(id)).length }} of
          {{ items.length }}
        </summary>
        <div class="buttons">
          <button type="button" @click="setGroup(items, true)">
            All canticles</button
          ><button type="button" @click="setGroup(items, false)">
            No canticles
          </button>
        </div>
        <label v-for="[id, title] in items" :key="id"
          ><input
            type="checkbox"
            :checked="enabled(id)"
            @change="setGroup([[id]], $event.target.checked)"
          />{{ title }}</label
        >
      </details>
      <fieldset v-else>
        <legend>{{ name }}</legend>
        <label v-for="[id, title] in items" :key="id"
          ><input
            type="checkbox"
            :checked="enabled(id)"
            @change="setGroup([[id]], $event.target.checked)"
          />{{ title }}</label
        >
      </fieldset>
    </template>
  </details>
</template>
<script setup>
import { computed } from 'vue';
import { musicPrefs as prefs } from './settings';
import { songs } from './repertoire';
const sections = [
  [
    'Opening',
    [
      ['pre1', 'O Lord, open our lips'],
      ['pre2', 'O God, make speed'],
      ['pre3', 'Gloria Patri in the Preces'],
      ['pre4', 'Praise the Lord'],
      ['psalms', 'Psalms'],
      ['lessons', 'Lesson responses'],
    ],
  ],
  ['Canticles', songs.map(([name, key]) => [key, name])],
  [
    'Prayers',
    [
      ['unison', 'Apostles’ Creed'],
      ['sal', 'Salutation and Let us pray'],
      ['kyrie', 'Kyrie'],
      ['father', 'Lord’s Prayer'],
      ['hear', 'O Lord, hear our prayer'],
      ['suffrages', 'Suffrages'],
      ['verses', 'Other versicles'],
      ['daycollect', 'Collect of the Day'],
      ['collect', 'Other collects'],
      ['mission', 'Prayer for Mission'],
      ['final', 'Final prayers'],
      ['amen', 'Standalone Amens'],
    ],
  ],
  [
    'Closing',
    [
      ['dismiss', 'Dismissal and Easter Alleluias'],
      ['grace', 'Grace and closing sentences'],
    ],
  ],
];
const parts = sections.flatMap(([, items]) => items);
const enabled = (id) => !prefs.disabled.includes(id);
const count = computed(() => parts.filter(([id]) => enabled(id)).length);
function setGroup(items, on) {
  const disabled = new Set(prefs.disabled);
  for (const [key] of items)
    if (on) disabled.delete(key);
    else disabled.add(key);
  prefs.disabled = [...disabled];
}
</script>
<style scoped>
.parts {
  border-block: 1px solid var(--rule);
  padding-block: 0.25em;
}
summary {
  cursor: pointer;
  padding: 0.55em 0;
}
fieldset {
  border: 0;
  padding: 0;
  min-width: 0;
  margin: 0.7em 0;
}
legend {
  font-weight: 600;
  padding: 0;
}
.parts label {
  display: flex;
  align-items: center;
  gap: 0.6em;
  padding: 0.36em 0;
  cursor: pointer;
}
input {
  width: 1.1em;
  height: 1.1em;
  flex: none;
  accent-color: var(--ink);
}
.buttons {
  display: flex;
  gap: 0.5em;
  flex-wrap: wrap;
}
button {
  font: inherit;
  color: var(--ink);
  background: var(--paper);
  border: 1px solid var(--rule);
  padding: 0.35em 0.7em;
  border-radius: 0.4em;
  cursor: pointer;
}
</style>
