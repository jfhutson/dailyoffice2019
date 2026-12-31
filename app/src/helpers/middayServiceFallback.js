/*
  TEST SITE ONLY. The server gives the Readings page Midday Prayer's psalms and
  reading when a lectionary is chosen for it (midday_service in
  site/office/api/views/index.py), but the live server doesn't yet. Until it
  does, this adds them, from the same tables as the office's stand-ins. The live
  server has no audio of them either, so the service is marked `imitated`. Once
  the server sends the service, this leaves it alone.
*/
import {
  chosen,
  madeUp,
  madeUpNote,
  middayPassages,
  passage,
  psalmList,
  yearNumber,
} from './lectionary1979Fallback';
import { middayPsalms } from './middayPsalmsFallback';
import {
  aelfricPassage,
  aelfricSupplement,
  SHORT_PASSAGES,
} from './middayReadingsFallback';
import { lessonReading, psalmReading } from './readingsLectionaryFallback';
import { CUSTOMARY, MIDDAY, OFFICE_1979, yearName } from './readingSources';

const NAME = 'Midday Prayer';
const PRAYER_BOOK_PSALMS = '119:105-112,121,124,126';

const titled = (citation) =>
  citation.replace(/[A-Z]+/g, (word) => word[0] + word.slice(1).toLowerCase());

// The supplementary reading of the day, or the lessons made up on a day
// without one, or none: { lectionary, lessons }.
function supplementary(choice, day, once) {
  if (choice === 'aelfric-supplement') {
    const source = `${CUSTOMARY}, Supplemental Lectionary`;
    const passages = aelfricSupplement(day);
    return {
      lectionary: source,
      lessons: passages.length
        ? [{ full: passages, abbreviated: passages, source }]
        : [],
    };
  }
  if (choice !== '1979-supplement') return { lessons: [] };
  const passages = middayPassages(day);
  if (passages.length) {
    const source = `Supplementary readings for the ${OFFICE_1979}, ${yearName(yearNumber(day))}`;
    return {
      lectionary: source,
      lessons: [{ full: passages, abbreviated: passages, source }],
    };
  }
  return {
    lectionary: OFFICE_1979,
    lessons: madeUp(day, once).map(({ day: on, feasts, citation }) => ({
      full: [passage(citation)],
      abbreviated: [passage(citation, true)],
      source: `${OFFICE_1979}: ${madeUpNote(on, feasts)}`,
    })),
  };
}

export async function withMiddayService(data, context) {
  const { date, settings, psalms } = context;
  const choice = chosen(settings || {}, 'midday');
  if (choice === '2019' || !data?.services || data.services[NAME]) return data;

  const day = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const own = middayPsalms(settings, day, data.calendarDate);
  const psalm = psalmReading(
    psalmList((own || PRAYER_BOOK_PSALMS).split(',')),
    own ? CUSTOMARY : MIDDAY,
    context
  );
  const once = chosen(settings, 'mp') === '1979-3';
  let { lectionary, lessons } = supplementary(choice, day, once);
  let readings;
  if (lessons.length) {
    readings = await Promise.all(
      lessons.map((lesson, index) => lessonReading(lesson, index, context))
    );
    if (readings.length === 1) {
      const [{ full, abbreviated }] = readings;
      const name = 'The Reading';
      readings = [
        { full: { ...full, name }, abbreviated: { ...abbreviated, name } },
      ];
    }
  } else {
    lectionary = `${MIDDAY}, by the ${CUSTOMARY}`;
    const key = aelfricPassage(day);
    const { sentence, traditional, citation } = SHORT_PASSAGES[key];
    const format = {
      name: 'The Reading',
      citation: titled(citation),
      text: `<p>${psalms === 'traditional' ? traditional : sentence}</p>`,
      testament: key === 'malachi' ? 'OT' : 'NT',
      cycle: null,
      reading_number: 1,
      source: lectionary,
      version: 'BCP 2019',
    };
    readings = [{ full: format, abbreviated: format }];
  }
  const service = {
    collects: [],
    traditional_collects: [],
    type: 'daily_office',
    name: NAME,
    lectionary,
    imitated: true,
    readings: [await psalm, ...readings],
  };
  return { ...data, services: { ...data.services, [NAME]: service } };
}
