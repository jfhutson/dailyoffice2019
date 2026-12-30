import { describe, expect, it } from 'vitest';

import { addPrayersToOffice } from '@/helpers/additionalPrayers';
import { ADDITIONAL_PRAYERS } from '@/helpers/additionalPrayersData';
import {
  arrangeIntercessions,
  markSelectedPrayers,
} from '@/helpers/officeIntercessions';

const line = (line_type, content) => ({ line_type, content });
const prayer = (title, type = 'heading') => [
  ...(type === 'subheading' ? [line('spacer', '')] : []),
  line(type, title),
  line('leader', `The words of ${title}`),
  line('congregation', 'Amen.'),
];
const INVITATION =
  'The Officiant may invite the People to offer intercessions and thanksgivings.';
const SILENCE =
  'Silence may be kept, and other intercessions and thanksgivings may be offered.';
const MORNING = [
  {
    name: 'Additional Collects',
    lines: ['Grace', 'Mission', 'The Church', 'The Sick'].flatMap((title) =>
      prayer(title)
    ),
  },
  {
    name: 'Intercessions, Thanksgivings, and Praise',
    lines: [
      line('heading', 'Intercessions, Thanksgivings, and Praise'),
      line('rubric', INVITATION),
      line('rubric', 'A hymn or anthem may be sung.'),
      line('speaker', 'Let us pause'),
    ],
  },
];
const litany = (...ending) => [
  MORNING[0],
  {
    name: 'Great Litany',
    lines: [
      line('heading', 'The Great Litany'),
      line('leader', 'Last collect'),
      ...ending,
    ],
  },
];

// The section's lines, with the places of the cycles and the list among them.
function order(modules, office, uuids = ['a', 'b']) {
  const arranged = arrangeIntercessions(
    markSelectedPrayers(modules, office, uuids)
  );
  const out = [];
  arranged.modules[arranged.module].lines
    .filter((l) => l.line_type !== 'speaker')
    .forEach((l, index) => {
      if (!/^The words of|^Amen/.test(l.content)) out.push(l.content);
      if (index === arranged.cycles) out.push('CYCLES');
      if (index === arranged.list) out.push('LIST');
    });
  return { out, arranged };
}

describe('the intercessions of an office', () => {
  it('are the rubric, the cycles, the added prayers and the list', () => {
    const { out, arranged } = order(MORNING, 'morning_prayer');
    expect(out).toEqual([
      'Intercessions, Thanksgivings, and Praise',
      INVITATION,
      'CYCLES',
      'The Church',
      'The Sick',
      'LIST',
      'A hymn or anthem may be sung.',
    ]);
    // The office's own collects stay where they are.
    expect(arranged.modules[0].lines).toEqual([
      ...prayer('Grace'),
      ...prayer('Mission'),
    ]);
    expect(MORNING[0].lines).toHaveLength(12);
  });

  it('are so with no prayers added', () => {
    const { out, arranged } = order(MORNING, 'morning_prayer', ['']);
    expect(out.slice(1, 4)).toEqual([INVITATION, 'CYCLES', 'LIST']);
    expect(arranged.modules[0]).toBe(MORNING[0]);
  });

  it('are so at Midday Prayer and Compline', () => {
    const church = prayer('The Church', 'subheading');
    const midday = [
      { name: 'Prayers', lines: prayer('Noon', 'subheading') },
      {
        name: 'Additional Collects',
        lines: [...church, line('rubric', SILENCE)],
      },
      { name: 'Conclusion', lines: [line('heading', 'The Dismissal')] },
    ];
    const wanted = [SILENCE, 'CYCLES', 'The Church', 'LIST'];
    expect(order(midday, 'midday_prayer', ['a']).out).toEqual(wanted);
    const compline = [
      {
        name: 'Prayers',
        lines: [
          ...prayer('Evening', 'subheading'),
          ...church,
          line('rubric', SILENCE),
        ],
      },
      { name: 'Nunc Dimittis', lines: [] },
    ];
    expect(order(compline, 'compline', ['a']).out).toEqual([
      '',
      'Evening',
      ...wanted,
    ]);
  });

  it('are so when the Litany ends with the Supplication', () => {
    const ending = 'The Supplication may end here, or may conclude with';
    const wanted = [
      'The Officiant may add other prayers.',
      'CYCLES',
      'The Church',
      'The Sick',
      'LIST',
    ];
    const start = ['The Great Litany', 'Last collect'];
    expect(order(litany(line('rubric', ending)), 'morning_prayer').out).toEqual(
      [...start, ...wanted, ending]
    );
    expect(order(litany(), 'morning_prayer').out).toEqual([
      ...start,
      ...wanted,
    ]);
  });

  it.each([
    [
      'The Officiant may add other prayers, and may end the Litany, saying',
      'The Officiant may add other prayers.',
      'The Officiant may end the Litany, saying',
    ],
    [
      'El Oficiante puede agregar otras oraciones y puede terminar la Letanía diciendo',
      'El Oficiante puede agregar otras oraciones.',
      'El Oficiante puede terminar la Letanía diciendo',
    ],
  ])('divide the rubric of the Litany’s other ending', (own, first, last) => {
    const { out } = order(
      litany(line('rubric', own), line('leader', 'The grace')),
      'morning_prayer'
    );
    expect(out.slice(2)).toEqual([
      first,
      'CYCLES',
      'The Church',
      'The Sick',
      'LIST',
      last,
      'The grace',
    ]);
  });

  it('have the prayers from other books after the Prayer Book’s', () => {
    const [{ uuid, title }] = ADDITIONAL_PRAYERS;
    const uuids = [uuid, 'a', 'b'];
    const marked = markSelectedPrayers(MORNING, 'morning_prayer', uuids);
    const { modules, module, cycles, list } = arrangeIntercessions(
      addPrayersToOffice(marked, 'morning_prayer', uuids)
    );
    expect(
      modules[module].lines
        .slice(cycles + 1, list + 1)
        .filter((l) => l.line_type === 'subheading')
        .map((l) => l.content)
    ).toEqual(['The Church', 'The Sick', title]);
  });

  it('leave an office alone that lacks the prayers, or a place for them', () => {
    const five = ['a', 'b', 'c', 'd', 'e'];
    expect(markSelectedPrayers(MORNING, 'morning_prayer', five)[0]).toBe(
      MORNING[0]
    );
    const marked = markSelectedPrayers([MORNING[0]], 'morning_prayer', ['a']);
    expect(arrangeIntercessions(marked)).toMatchObject({
      modules: marked,
      module: -1,
    });
  });
});
