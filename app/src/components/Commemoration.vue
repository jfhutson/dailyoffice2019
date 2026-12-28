<template>
  <article class="commemoration">
    <h2 class="commemoration__name">
      <span class="swatch" :class="`swatch--${colorName}`" aria-hidden="true" />
      <span v-html="commemoration.name" />
    </h2>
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
    <details
      v-if="infoSetting === 'biography_links' && furtherReading.length"
      :key="commemoration.uuid"
      class="commemoration__reading"
    >
      <summary>Further reading <UiIcon name="chevron-down" /></summary>
      <ul>
        <li v-for="life in furtherReading" :key="life.url">
          <a
            :href="life.url"
            target="_blank"
            rel="noopener"
            class="commemoration__more"
            >{{ life.source
            }}<span v-if="life.origin" class="commemoration__origin">
              ({{ life.origin }})</span
            ><template v-if="life.title">: {{ life.title }}</template></a
          >
          {{ ' ' }}<UiTag v-if="life.pdf">PDF</UiTag>
        </li>
      </ul>
    </details>
  </article>
</template>

<script>
export default {
  props: ['commemoration'],
  computed: {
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
    // Its life in other churches' books and a blog: none if none of them has it.
    biographyLinks() {
      return this.commemoration.biography_links || [];
    },
    // Wikipedia first, naming each article when there are several.
    furtherReading() {
      const several = this.wikipediaLinks.length > 1;
      const articles = this.wikipediaLinks.map((url) => ({
        source: 'Wikipedia',
        title: several
          ? decodeURIComponent(url.split('/').pop()).replaceAll('_', ' ')
          : '',
        url,
      }));
      return [...articles, ...this.biographyLinks];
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
.commemoration__links,
.commemoration__reading {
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

.commemoration__reading summary {
  width: fit-content;
  padding: 0.3em 0;
  font-style: italic;
  color: var(--accent);
  list-style: none;
  cursor: pointer;
}

.commemoration__reading summary::-webkit-details-marker {
  display: none;
}

.commemoration__reading summary:hover {
  text-decoration: underline;
}

.commemoration__reading summary:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
  border-radius: var(--radius-sm);
}

.commemoration__reading summary .ui-icon {
  font-size: 0.8em;
  transition: transform var(--duration) var(--ease);
}

.commemoration__reading[open] summary .ui-icon {
  transform: rotate(180deg);
}

.commemoration__reading ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.commemoration__reading li {
  padding: 0.3em 0;
}

/* These names are long: let them wrap on a phone. */
.commemoration__reading .commemoration__more {
  white-space: normal;
}

.commemoration__origin {
  font-style: normal;
}

.commemoration__links .ui-icon {
  vertical-align: -0.1em;
}
</style>
