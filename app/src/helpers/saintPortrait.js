/*
  A saint's picture, as the commemoration API gives it
  ====================================================
  The API sends `image` only for a freely licensed picture (public domain,
  CC BY or CC BY-SA) that is kept on the site and has been approved (see site/churchcal/saint_images.py). Its `url`
  is a path on the API server ("/uploads/saints/…").
*/

export function saintPortrait(
  commemoration,
  name = '',
  base = import.meta.env.VITE_API_URL
) {
  const image = commemoration?.image;
  if (!image?.url) return null;
  let url;
  try {
    url = new window.URL(image.url, base || window.location.origin).href;
  } catch {
    return null;
  }
  const plainName = String(name || commemoration.name || '')
    .replace(/<[^>]*>/g, '')
    .trim();
  return {
    url,
    alt: image.title ? `${plainName}: ${image.title}` : plainName,
    credit: image.credit || 'Wikimedia Commons',
    source: image.source_url || url,
    // CC BY and CC BY-SA ask for a link to the licence with the credit.
    license: image.license || '',
    licenseUrl: image.license_url || '',
  };
}
