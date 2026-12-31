import { ref } from 'vue';
import { displayState } from '@/helpers/displayPreferences';
import { markDropCap } from '@/helpers/dropCap';

/**
 * For a component that draws a reading's HTML. `mark(html, picture)` opens it
 * with an initial, if the setting is on: the picture of that name, or a letter.
 * With `onError` on the element (@error.capture), a picture that can't be loaded
 * gives way to the letter.
 */
export function useReadingInitial() {
  const failed = ref(null);
  return {
    mark(html, picture = null) {
      if (!displayState.dropCaps) return html;
      const shown = picture && picture !== failed.value ? picture : null;
      return markDropCap(html, undefined, shown);
    },
    onError({ target }) {
      if (!target?.matches?.('.prayer-initial__picture')) return;
      failed.value = target.getAttribute('src').match(/([^/]+)\.webp$/)[1];
    },
  };
}
