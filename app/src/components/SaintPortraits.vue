<template>
  <div
    v-if="portraits.length"
    class="saint-portraits"
    :class="{
      'saint-portraits--group': portraits.length > 1,
      'saint-portraits--centered': centered,
      'saint-portraits--small': small,
      'saint-portraits--wide': kinds.includes('wide'),
      'saint-portraits--panorama': kinds.includes('panorama'),
    }"
  >
    <figure
      v-for="portrait in portraits"
      :key="portrait.url"
      class="saint-portraits__figure"
      :style="{ '--picture-width': width(portrait.url) }"
    >
      <router-link :to="link">
        <img
          :src="portrait.url"
          :alt="portrait.alt"
          loading="lazy"
          @load="measure($event, portrait.url)"
          @error="failed.push(portrait.url)"
        />
      </router-link>
      <figcaption>
        <span
          v-if="portraits.length > 1 && portrait.subject"
          class="saint-portraits__subject"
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
</template>

<script>
import {
  pictureKind,
  pictureWidth,
  saintPortraits,
} from '@/helpers/saintPortrait';

// A saint's picture on the office pages (one each for a pair or group), with
// its credit, linking to the saint's own page. Any that fail to load are
// hidden.
export default {
  name: 'SaintPortraits',
  props: {
    commemoration: { type: Object, default: null },
    centered: { type: Boolean, default: false },
    // Smaller, for the office pages.
    small: { type: Boolean, default: false },
  },
  data() {
    // Each loaded picture's shape (width / height), by url.
    return { failed: [], shapes: {} };
  },
  methods: {
    measure(event, url) {
      const { naturalWidth, naturalHeight } = event.target;
      if (naturalWidth && naturalHeight)
        this.shapes[url] = naturalWidth / naturalHeight;
    },
    width(url) {
      return pictureWidth(this.shapes[url]).toFixed(2);
    },
  },
  computed: {
    portraits() {
      if (!this.commemoration) return [];
      return saintPortraits(this.commemoration).filter(
        (portrait) => !this.failed.includes(portrait.url)
      );
    },
    kinds() {
      return this.portraits.map(({ url }) => pictureKind(this.shapes[url]));
    },
    link() {
      return `/commemorations/${this.commemoration?.uuid}`;
    },
  },
};
</script>

<style scoped>
.saint-portraits {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 0.75em;
  margin: 0.5em 0 0.3em;
  text-align: left;
}

.saint-portraits--centered {
  justify-content: center;
  margin: 0.8em auto 0.2em;
  text-align: center;
}

.saint-portraits__figure {
  margin: 0;
  max-width: min(
    calc(var(--picture-width) * var(--picture-scale, 1.75) * 1em),
    100%
  );
}

/* A pair or group: smaller pictures side by side. */
.saint-portraits--group {
  --picture-scale: 1.25;
}

.saint-portraits__figure img {
  display: block;
  max-width: 100%;
  height: auto;
  border-radius: var(--radius-sm);
  box-shadow: 0 0 0 1px var(--rule);
}

.saint-portraits--centered .saint-portraits__figure img {
  margin: 0 auto;
}

.saint-portraits__figure figcaption {
  margin-top: 0.35em;
  font-size: 0.72em;
  line-height: 1.35;
  color: var(--ink-faint);
}

.saint-portraits__figure figcaption a {
  color: inherit;
}

.saint-portraits__subject {
  display: block;
  font-variant-caps: all-small-caps;
  letter-spacing: 0.04em;
  color: var(--ink-soft);
}

/* The office pages: a small picture beside the saint's short life. */
.saint-portraits--small {
  --picture-scale: 1;
  gap: 0.5em;
}

.saint-portraits--small.saint-portraits--group {
  --picture-scale: 0.72;
}

.saint-portraits--small .saint-portraits__figure figcaption {
  font-size: 0.62em;
}
</style>
