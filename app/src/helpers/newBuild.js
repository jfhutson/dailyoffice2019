/*
  Reload after a deploy
  =====================
  After a deploy, an open tab may ask for a page chunk that no longer exists.
  Reload to pick up the new build (at most once a minute, so a chunk that is
  truly missing can't cause a reload loop). When the chunk was for a page the
  reader was on the way to, go on to that page: reloading the one they were
  leaving makes the first click on a link seem to do nothing.
*/
export function installNewBuildReload(
  router,
  reload = () => window.location.reload()
) {
  // The page being opened, while its chunk loads.
  let pending = null;
  router.beforeEach((to, from) => {
    pending = from.matched.length ? to : null;
  });
  // A navigation overtaken by a newer one also ends here; keep the newer one.
  router.afterEach((to) => {
    if (pending === to) pending = null;
  });

  window.addEventListener('vite:preloadError', (event) => {
    const destination = pending;
    pending = null;
    try {
      const last = Number(window.sessionStorage.getItem('reloadedForNewBuild'));
      if (Date.now() - last < 60000) return;
      window.sessionStorage.setItem('reloadedForNewBuild', String(Date.now()));
    } catch {
      return;
    }
    event.preventDefault();
    if (destination) {
      const { pathname, search, hash } = window.location;
      const { href } = router.resolve(destination.fullPath);
      // After Back or Forward the address has already changed.
      if (href !== pathname + search + hash) {
        window.history.pushState(null, '', href);
      }
    }
    reload();
  });
}
