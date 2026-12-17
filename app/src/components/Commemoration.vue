<template>
  <article class="commemoration">
    <h2 class="commemoration__name">
      <span class="swatch" :class="`swatch--${colorName}`" aria-hidden="true" />
      <span v-html="commemoration.name" />
    </h2>
    <div
      v-if="portraits.length"
      class="commemoration__portraits"
      :class="{ 'commemoration__portraits--group': portraits.length > 1 }"
    >
      <figure
        v-for="portrait in portraits"
        :key="portrait.url"
        class="commemoration__portrait"
      >
        <router-link :to="link">
          <img
            :src="portrait.url"
            :alt="portrait.alt"
            loading="lazy"
            @error="failedPortraits.push(portrait.url)"
          />
        </router-link>
        <figcaption>
          <span
            v-if="portraits.length > 1 && portrait.subject"
            class="commemoration__portrait-subject"
            >{{ portrait.subject }}</span
          >
          <a :href="portrait.source" target="_blank" rel="noopener">{{
            portrait.credit
          }}</a
          ><template v-if="portrait.licenseUrl">
            ·
            <a :href="portrait.licenseUrl" target="_blank" rel="noopener"
              >License</a
            ></template
          >
        </figcaption>
      </figure>
    </div>
    <p v-if="commemoration.ai_one_sentence" class="commemoration__bio">
      {{ commemoration.ai_one_sentence }}
      <template v-if="infoSetting === 'full_hagiography' && hasBio">
        <router-link :to="link" class="commemoration__more">
          Read the life&nbsp;›
        </router-link>
      </template>
    </p>
    <p
      v-if="infoSetting === 'wikipedia' && wikipediaLinks.length"
      class="commemoration__links"
    >
      <a
        v-for="(href, index) in wikipediaLinks"
        :key="index"
        :href="href"
        target="_blank"
        rel="noopener"
        class="commemoration__more"
      >
        <UiIcon name="wikipedia" /> Wikipedia
      </a>
    </p>
  </article>
</template>

<script>
import { saintPortraits } from '@/helpers/saintPortrait';

export default {
  props: ['commemoration'],
  data() {
    return { failedPortraits: [] };
  },
  computed: {
    // The saint's picture (one each for a pair or group), as on the saint's
    // own page; any that fail to load are hidden.
    portraits() {
      return saintPortraits(this.commemoration).filter(
        (portrait) => !this.failedPortraits.includes(portrait.url)
      );
    },
    link() {
      return `/commemorations/${this.commemoration.uuid}`;
    },
    hasBio() {
      return Boolean(this.commemoration.ai_one_sentence);
    },
    colorName() {
      const colors = this.commemoration.colors || [];
      return String(colors[0] || 'white').toLowerCase();
    },
    wikipediaLinks() {
      return Array.isArray(this.commemoration.links)
        ? this.commemoration.links
        : [];
    },
    infoSetting() {
      return (
        this.$store.state.settings?.commemoration_info || 'full_hagiography'
      );
    },
  },
};
</script>

<style scoped>
/* Inherits its size from the office title block, which follows the reader's
   text size. */
.commemoration__name {
  display: flex;
  align-items: baseline;
  gap: 0.5em;
  font-size: 1em;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ink);
}

.commemoration__bio,
.commemoration__links {
  margin-top: 0.2em;
  padding-left: 1.05em;
  font-size: 0.94em;
  line-height: 1.45;
  color: var(--ink-soft);
}

.commemoration__more {
  white-space: nowrap;
  font-style: italic;
  text-decoration: none;
}

.commemoration__more:hover {
  text-decoration: underline;
}

.commemoration__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75em;
}

.commemoration__links .ui-icon {
  vertical-align: -0.1em;
}

.commemoration__portraits {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 0.75em;
  margin: 0.5em 0 0.3em;
  padding-left: 1.05em;
}

.commemoration__portrait {
  margin: 0;
  max-width: min(14em, 100%);
}

/* A pair or group: smaller pictures side by side. */
.commemoration__portraits--group .commemoration__portrait {
  flex: 0 1 9em;
}

.commemoration__portrait img {
  display: block;
  max-width: 100%;
  max-height: 16em;
  width: auto;
  object-fit: contain;
  border-radius: var(--radius-sm);
  box-shadow: 0 0 0 1px var(--rule);
}

.commemoration__portraits--group .commemoration__portrait img {
  max-height: 11em;
}

.commemoration__portrait figcaption {
  margin-top: 0.35em;
  font-size: 0.72em;
  line-height: 1.35;
  color: var(--ink-faint);
}

.commemoration__portrait figcaption a {
  color: inherit;
}

.commemoration__portrait-subject {
  display: block;
  font-variant-caps: all-small-caps;
  letter-spacing: 0.04em;
  color: var(--ink-soft);
}
</style>
