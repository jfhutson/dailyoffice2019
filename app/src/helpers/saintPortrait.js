/*
  A saint's pictures, as the commemoration API gives them
  =======================================================
  The API sends `images`: freely licensed pictures (public domain, CC BY or
  CC BY-SA) kept on the site and approved (see site/churchcal/saint_images.py).
  A saint or feast has one; a pair or group has one for each, in order, each
  naming whom it shows (`subject`). Each `url` is a path on the API server
  ("/uploads/saints/…").
*/

import { fallbackImages } from './saintPicturesFallback';

// The caption: the licence only, and the artist only where the licence
// requires credit (CC BY and CC BY-SA); never the picture's title.
function shortCredit(image) {
  const license = plain(image.license);
  const artist = plain(image.artist);
  if (/^CC BY/.test(license) && artist) return `${artist}, ${license}`;
  return license || 'Wikimedia Commons';
}

function plain(text) {
  return String(text || '')
    .replace(/<[^>]*>/g, '')
    .trim();
}

/*
  How wide to show a picture, in em, from its shape (width / height), so that
  every picture can be made out. An ordinary portrait (3:4) is 6.75em by 9em. A
  wide picture is usually a scene of many small figures, so the wider it is the
  larger it gets, in height too. A tall, narrow figure gets taller rather than
  ever thinner. The page limits the result to the width it has.
*/
const PORTRAIT_SHAPE = 3 / 4;
const PORTRAIT_WIDTH = 6.75;

export function pictureWidth(shape) {
  if (!(shape > 0) || !Number.isFinite(shape)) return PORTRAIT_WIDTH;
  const power = shape > PORTRAIT_SHAPE ? 1.4 : 0.4;
  return PORTRAIT_WIDTH * (shape / PORTRAIT_SHAPE) ** power;
}

// Too wide to be made out beside text: 'panorama' anywhere, 'wide' on a phone.
export function pictureKind(shape) {
  if (shape > 1.6) return 'panorama';
  return shape > 1.25 ? 'wide' : '';
}

export function saintPortraits(
  commemoration,
  name = '',
  base = import.meta.env.VITE_API_URL
) {
  // TEST SITE ONLY: the live server sends no `images` yet; see saintPicturesFallback.js.
  const images = Array.isArray(commemoration?.images)
    ? commemoration.images
    : fallbackImages(commemoration);
  const plainName = plain(name || commemoration?.name);
  const portraits = [];
  for (const image of images) {
    if (!image?.url) continue;
    let url;
    try {
      url = new window.URL(image.url, base || window.location.origin).href;
    } catch {
      continue;
    }
    const subject = plain(image.subject);
    const who = images.length > 1 && subject ? subject : plainName;
    portraits.push({
      url,
      subject,
      alt: image.title ? `${who}: ${image.title}` : who,
      credit: shortCredit(image),
      source: image.source_url || url,
      // CC BY and CC BY-SA ask for a link to the licence with the credit.
      license: image.license || '',
      licenseUrl: image.license_url || '',
    });
  }
  return portraits;
}
