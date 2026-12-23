import { beforeEach, describe, expect, it, vi } from 'vitest';
import { h } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import { installNewBuildReload } from '@/helpers/newBuild';

const page = { render: () => h('p') };
const reload = vi.fn();

// What Vite's import() helper does when a chunk can't be loaded.
function missingChunk() {
  const event = new window.Event('vite:preloadError', { cancelable: true });
  window.dispatchEvent(event);
  if (!event.defaultPrevented) throw new Error('missing chunk');
}

const address = () => window.location.pathname + window.location.search;

let slow;
const router = createRouter({
  history: createWebHistory('/base/'),
  routes: [
    { path: '/', component: page },
    { path: '/about', component: page },
    { path: '/psalms', component: async () => missingChunk() },
    { path: '/slow', component: () => slow },
  ],
});
router.onError(() => {});
installNewBuildReload(router, reload);

describe('a page chunk missing after a deploy', () => {
  beforeEach(async () => {
    await router.push('/about');
    await router.push('/');
    window.sessionStorage.clear();
    reload.mockClear();
  });

  it('reloads at the page being opened, not the one being left', async () => {
    await router.push('/psalms?topic=praise').catch(() => {});
    expect(address()).toBe('/base/psalms?topic=praise');
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it('reloads in place when no page was being opened', () => {
    missingChunk();
    expect(address()).toBe('/base/');
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it('goes to the newer page when one navigation overtakes another', async () => {
    let arrive;
    slow = new Promise((resolve) => (arrive = resolve));
    const first = router.push('/about');
    const second = router.push('/slow');
    await first;
    await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/'));
    missingChunk();
    expect(address()).toBe('/base/slow');
    arrive(page);
    await second;
  });

  it('reloads at most once a minute, and forgets the failed page', async () => {
    window.sessionStorage.setItem('reloadedForNewBuild', String(Date.now()));
    await expect(router.push('/psalms')).rejects.toThrow('missing chunk');
    expect(reload).not.toHaveBeenCalled();
    expect(address()).toBe('/base/');

    window.sessionStorage.clear();
    missingChunk();
    expect(address()).toBe('/base/');
    expect(reload).toHaveBeenCalledTimes(1);
  });
});
