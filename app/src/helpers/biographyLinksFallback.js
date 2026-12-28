/*
  TEST SITE ONLY. Biography links are a server feature
  (site/churchcal/biography_links.py and
  office/migrations/0040_commemoration_info_biography_links.py), but the test
  site talks to the live server, which doesn't have them yet. Until it does,
  this adds the choice to Commemoration Info and works out the links from the
  same data file the server reads. Once the server sends them, none of this
  runs.
*/
import data from '../../../site/churchcal/data/biography_links.json';

const VALUE = 'biography_links';

const byUuid = new Map(data.commemorations.map((c) => [c.uuid, c]));

// As _links in site/churchcal/biography_links.py.
function sourceLinks(source, place) {
  let places = [['', `#page=${place}`]];
  if (!source.pdf) places = [['', place]];
  else if (Array.isArray(place))
    places = place.map((life) => [life.title, `#page=${life.page}`]);
  return places.map(([title, end]) => ({
    source: source.name,
    origin: source.origin,
    title,
    url: source.url + end,
    pdf: source.pdf,
  }));
}

export function fallbackBiographyLinks(commemoration) {
  const entry = byUuid.get(String(commemoration?.uuid || ''));
  if (!entry) return [];
  return data.sources
    .filter((source) => source.key in entry)
    .flatMap((source) => sourceLinks(source, entry[source.key]));
}

/* The available settings with Biography links before Off in Commemoration Info. */
export function withBiographyLinksOption(available) {
  if (!Array.isArray(available)) return available;
  return available.map((setting) => {
    const options = setting.options;
    if (
      setting.name !== 'commemoration_info' ||
      !Array.isArray(options) ||
      options.some((o) => o.value === VALUE)
    ) {
      return setting;
    }
    const option = {
      uuid: `test-site-${VALUE}`,
      name: 'Biography links',
      description:
        "Links to biographies on Wikipedia, in the Episcopal Church's Lesser Feasts and Fasts and A Great Cloud of Witnesses, and in other collections, where available",
      value: VALUE,
      order: 2,
      abbreviation: 'D',
    };
    const off = options.filter((o) => o.value === 'off');
    return {
      ...setting,
      options: [
        ...options.filter((o) => o.value !== 'off'),
        option,
        ...off.map((o) => ({ ...o, order: 3 })),
      ],
    };
  });
}
