/*
  E-book pictures
  ===============
  The pictures of an e-book: the saints' at the head of each day, and the painted
  and engraved initials. Each is fetched once and made into a small JPEG on white
  (no wider or taller than MAX_SIDE), so the book stays small and every e-reader,
  Kindle included, can show it: Kindle has no transparency. A picture that can't
  be fetched or decoded is left out (null), and the book is made without it.
*/

const MAX_SIDE = 600;
const QUALITY = 0.82;

async function decode(blob) {
  if (window.createImageBitmap) return window.createImageBitmap(blob);
  const url = window.URL.createObjectURL(blob);
  try {
    const image = new window.Image();
    image.src = url;
    await image.decode();
    return image;
  } finally {
    window.URL.revokeObjectURL(url);
  }
}

async function toJpeg(blob) {
  const image = await decode(blob);
  const width = image.width || image.naturalWidth;
  const height = image.height || image.naturalHeight;
  if (!width || !height) return null;
  const scale = Math.min(1, MAX_SIDE / Math.max(width, height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const context = canvas.getContext('2d');
  if (!context) return null;
  // A transparent picture goes on white, not black.
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close?.();
  const jpeg = await new Promise((resolve) =>
    canvas.toBlob(resolve, 'image/jpeg', QUALITY)
  );
  return jpeg ? new Uint8Array(await jpeg.arrayBuffer()) : null;
}

/*
  A loader for one book: load(url) resolves to { href, bytes, mediaType }
  for the book's images/ folder, or null. Each picture is fetched only once.
*/
export function pictureLoader({ fetch = window.fetch.bind(window) } = {}) {
  const loaded = new Map();
  let count = 0;
  async function fetchOne(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) return null;
      const bytes = await toJpeg(await response.blob());
      if (!bytes) return null;
      count += 1;
      return {
        href: `images/picture-${count}.jpg`,
        bytes,
        mediaType: 'image/jpeg',
      };
    } catch {
      return null;
    }
  }
  return function load(url) {
    if (!loaded.has(url)) loaded.set(url, fetchOne(url));
    return loaded.get(url);
  };
}
