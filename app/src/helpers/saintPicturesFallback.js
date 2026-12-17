/*
  TEST SITE ONLY. Saints' pictures are a server feature
  (site/churchcal/saint_images.py), but the test site talks to the live server,
  which doesn't send them yet. Until it does, this gives the pictures from
  ../data/saintPicturesFallback.json (made by
  app/scripts/make-saint-pictures-fallback.mjs), matched by uuid, then by name.
  They are Commons' own thumbnails, every one that passes the licence check,
  not approved one by one. Once the server sends `images`, none of this runs.
*/
import data from '../data/saintPicturesFallback.json';

export function fallbackImages(commemoration) {
  const uuid = String(commemoration?.uuid || '');
  const name = String(commemoration?.name || '');
  return data.byUuid[uuid] || data.byName[name] || [];
}
