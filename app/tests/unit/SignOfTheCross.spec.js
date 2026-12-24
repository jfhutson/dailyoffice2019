// @vitest-environment jsdom

import { mount } from '@vue/test-utils';
import fs from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import OfficeCongregation from '@/components/OfficeCongregation.vue';
import OfficeCongregationDialogue from '@/components/OfficeCongregationDialogue.vue';
import OfficeLeader from '@/components/OfficeLeader.vue';
import OfficeLeaderDialogue from '@/components/OfficeLeaderDialogue.vue';
import SignOfTheCrossPlaces from '@/components/SignOfTheCrossPlaces.vue';
import {
  displayState,
  loadDisplayPreferences,
} from '@/helpers/displayPreferences';
import { DEVICE_SETTINGS } from '@/helpers/deviceSettings';
import {
  isPlaceOn,
  markCrossLines,
  PLACES,
  setEveryPlace,
  setPlace,
  shownContent,
  withCross,
} from '@/helpers/signOfTheCross';
import { DynamicStorage } from '@/helpers/storage';
import UiButton from '@/ui/UiButton.vue';
import UiCheckbox from '@/ui/UiCheckbox.vue';
import UiDisclosure from '@/ui/UiDisclosure.vue';

const { saved } = vi.hoisted(() => ({ saved: new Map() }));
vi.mock('@/helpers/storage', () => ({
  DynamicStorage: {
    getItem: vi.fn(async (key) => saved.get(key) ?? null),
    setItem: vi.fn(async (key, value) => saved.set(key, value)),
  },
}));

afterEach(() => {
  displayState.signOfTheCrossPlaces = {};
  saved.clear();
});

// Only this place marked.
const only = (key) => {
  displayState.signOfTheCrossPlaces = Object.fromEntries(
    PLACES.map((place) => [place.key, place.key === key])
  );
};

const line = (content, extra = {}) => ({
  id: 'x',
  content,
  line_type: 'leader',
  ...extra,
});

describe('the sign of the cross by a line’s place', () => {
  beforeEach(() => {
    displayState.signOfTheCross = true;
  });
  afterEach(() => {
    displayState.signOfTheCross = false;
  });
  const shown = (lines, name) =>
    markCrossLines(lines, name).map((l) => shownContent(l));

  it('opens each opening sentence with the cross', () => {
    expect(
      shown(
        [
          line('Opening Sentence', { line_type: 'heading' }),
          line(
            'The hour is coming, and is now here, when the true worshipers will worship the Father.'
          ),
          line('JOHN 4:23', { line_type: 'citation' }),
        ],
        'Opening Sentence'
      )
    ).toEqual([
      'Opening Sentence',
      '✠ The hour is coming, and is now here, when the true worshipers will worship the Father.',
      'JOHN 4:23',
    ]);
  });

  it('leaves Compline’s opening versicle to its cross at “Our help”', () => {
    expect(
      shown(
        [
          line('Opening Sentence', { line_type: 'heading' }),
          line(
            'The Lord Almighty grant us a peaceful night and a perfect end.',
            {
              line_type: 'leader_dialogue',
            }
          ),
          line('Our help is in the Name of the Lord;', {
            line_type: 'leader_dialogue',
          }),
        ],
        'Opening Sentence'
      ).slice(1)
    ).toEqual([
      'The Lord Almighty grant us a peaceful night and a perfect end.',
      '✠ Our help is in the Name of the Lord;',
    ]);
  });

  it('marks “O God, make speed” only where it opens its section', () => {
    const preces = [
      line('The Preces', { line_type: 'heading' }),
      line('O Lord, open our lips;', { line_type: 'leader_dialogue' }),
      line('And our mouth shall proclaim your praise.', {
        line_type: 'congregation_dialogue',
      }),
      line('O God, make speed to save us;', { line_type: 'leader_dialogue' }),
    ];
    expect(shown(preces, 'Preces')).toEqual([
      'The Preces',
      'O Lord, ✠ open our lips;',
      'And our mouth shall proclaim your praise.',
      'O God, make speed to save us;',
    ]);
    const midday = [
      line('Invitatory', { line_type: 'heading' }),
      line('O God, make speed to save us;', { line_type: 'leader_dialogue' }),
    ];
    expect(shown(midday, 'Invitatory')[1]).toBe(
      '✠ O God, make speed to save us;'
    );
  });

  it('leaves the lines themselves unchanged', () => {
    const lines = [line('A sentence.')];
    const marked = markCrossLines(lines, 'Opening Sentence');
    expect(marked[0]).not.toBe(lines[0]);
    expect(lines[0].cross_place).toBeUndefined();
  });
});

describe('the places for the sign of the cross', () => {
  it('marks the customary places, in both language styles', () => {
    const cases = {
      'O Lord, open our lips;': 'O Lord, ✠ open our lips;',
      'O Lord, open thou our lips;': 'O Lord, ✠ open thou our lips;',
      'O God, make speed to save us;': '✠ O God, make speed to save us;',
      'Our help is in the Name of the Lord;':
        '✠ Our help is in the Name of the Lord;',
      'Blessed be the Lord, the God of Israel; *':
        '✠ Blessed be the Lord, the God of Israel; *',
      'Blessed be the Lord God of Israel, *':
        '✠ Blessed be the Lord God of Israel, *',
      'My soul magnifies the Lord, *': '✠ My soul magnifies the Lord, *',
      'My soul doth magnify the Lord, *': '✠ My soul doth magnify the Lord, *',
      'Lord, now let your servant depart in peace, *':
        '✠ Lord, now let your servant depart in peace, *',
      'Lord, now lettest thou thy servant depart in peace, *':
        '✠ Lord, now lettest thou thy servant depart in peace, *',
      'the resurrection of the body,': 'the resurrection ✠ of the body,',
      'May almighty God grant us forgiveness of all our sins.':
        '✠ May almighty God grant us forgiveness of all our sins.',
      'The almighty and merciful Lord, Father, Son, and Holy Spirit, bless us and keep us. Amen.':
        '✠ The almighty and merciful Lord, Father, Son, and Holy Spirit, bless us and keep us. Amen.',
    };
    for (const [text, marked] of Object.entries(cases)) {
      expect(withCross(text), text).toBe(marked);
    }
  });

  it('marks the pardon in the absolution', () => {
    expect(
      withCross(
        'Almighty God ... live. He pardons and absolves all who truly repent.'
      )
    ).toBe(
      'Almighty God ... live. ✠ He pardons and absolves all who truly repent.'
    );
    expect(
      withCross(
        'The Almighty and merciful Lord grant you absolution and remission of all your sins.'
      )
    ).toMatch(/^✠ The Almighty/);
  });

  it('leaves other text alone', () => {
    for (const text of [
      'O Lord, make haste to help us.',
      // Said by a lay officiant, it is a prayer, not an absolution.
      'Grant to your faithful people, merciful Lord, pardon and peace; that we may be cleansed from all our sins.',
      'And grant that in the world to come we may have life everlasting. Amen.',
      'Let us bless the Lord.',
      // The creed's cross is at the resurrection of the body.
      'and the life everlasting. Amen.',
      // Customs without good support: left unmarked.
      'The Lord Almighty grant us a peaceful night and a perfect end.',
      'let us never be put to shame.',
      'The grace of our Lord Jesus Christ, and the love of God, and the fellowship of the Holy Spirit, be with us all evermore.',
      'May the God of hope fill us with all joy and peace in believing through the power of the Holy Spirit.',
      // Family Morning Prayer's Psalm 51:15 is not the office's versicle.
      'O Lord, open my lips, and my mouth shall proclaim your praise.',
      null,
    ]) {
      expect(withCross(text), String(text)).toBeNull();
    }
    expect(withCross('✠ O God, make speed to save us;')).toBeNull();
  });

  it('uses no lookbehind, which stops the app on iPhones before iOS 16.4', () => {
    for (const rule of PLACES.flatMap(({ rules }) => rules || [])) {
      expect(rule.source).not.toMatch(/\(\?<[=!]/);
    }
  });

  it('still matches the Prayer Book texts the server sends', () => {
    // A guard against a text's wording changing under a rule.
    const site = path.resolve(__dirname, '../../../site/office/api');
    const texts = fs
      .readdirSync(path.join(site, 'texts'))
      .filter((name) => name.endsWith('.csv'))
      .map((name) => fs.readFileSync(path.join(site, 'texts', name), 'utf8'));
    texts.push(fs.readFileSync(path.join(site, 'views', 'index.py'), 'utf8'));
    const lines = texts.flatMap((text) =>
      [...text.matchAll(/"([^"\n]+)"/g)].map((match) => match[1].trim())
    );
    // The reading's announcement is put together in office/utils.py.
    lines.push(
      'A reading from the Gospel of our Lord Jesus Christ according to St. John, beginning with the first chapter, the first verse'
    );
    for (const rule of PLACES.flatMap(({ rules }) => rules || [])) {
      expect(
        lines.some((text) => rule.test(text)),
        String(rule)
      ).toBe(true);
    }
  });
});

describe('Display → Sign of the cross', () => {
  beforeEach(() => {
    displayState.signOfTheCross = true;
  });
  afterEach(() => {
    displayState.signOfTheCross = false;
  });

  it('marks only spoken lines, and only when turned on', () => {
    const versicle = line('O God, make speed to save us;', {
      line_type: 'leader_dialogue',
    });
    expect(shownContent(versicle)).toBe('✠ O God, make speed to save us;');
    expect(
      shownContent(
        line('O God, make speed to save us;', { line_type: 'rubric' })
      )
    ).toBe('O God, make speed to save us;');
    displayState.signOfTheCross = false;
    expect(shownContent(versicle)).toBe('O God, make speed to save us;');
  });

  it('sets ✠ in its own red span in each kind of spoken line', () => {
    for (const [component, lineType] of [
      [OfficeLeader, 'leader'],
      [OfficeCongregation, 'congregation'],
      [OfficeLeaderDialogue, 'leader_dialogue'],
      [OfficeCongregationDialogue, 'congregation_dialogue'],
    ]) {
      const wrapper = mount(component, {
        props: {
          line: line('O God, make speed to save us;', { line_type: lineType }),
        },
      });
      const cross = wrapper.find('.sign-of-the-cross');
      expect(cross.exists(), lineType).toBe(true);
      expect(cross.text()).toBe('✠');
      expect(cross.attributes('aria-label')).toBe('sign of the cross');
      expect(wrapper.text()).toContain('✠ O God, make speed to save us;');
    }
  });

  it('marks only a cross that opens the line as leading', () => {
    const opening = mount(OfficeLeader, {
      props: { line: line('O God, make speed to save us;') },
    });
    expect(
      opening.find('.sign-of-the-cross').classes('sign-of-the-cross--leading')
    ).toBe(true);
    const within = mount(OfficeLeader, {
      props: {
        line: line('Almighty God ... He pardons and absolves all who repent.'),
      },
    });
    expect(
      within.find('.sign-of-the-cross').classes('sign-of-the-cross--leading')
    ).toBe(false);
  });

  it('stands before a prayer’s letter, not before its hidden first word', () => {
    only('first_and_last');
    const words = 'The grace of our Lord Jesus Christ, and the love of God, be';
    const wrapper = mount(OfficeLeader, {
      props: { line: line(words, { initial: 'the-grace' }) },
    });
    expect(wrapper.findAll('.sign-of-the-cross')).toHaveLength(1);
    const cross = wrapper.get('.prayer-initial-cross');
    expect(cross.attributes('aria-label')).toBe('sign of the cross');
    expect(cross.element.nextElementSibling).toBe(
      wrapper.get('a.prayer-initial').element
    );
    expect(wrapper.get('p').text()).toBe(words);
    // A cross within a prayer stays there.
    only('absolution');
    const absolution = mount(OfficeLeader, {
      props: {
        line: line(
          'Almighty God, the Father of our Lord ... He pardons and absolves all',
          { initial: 'absolution' }
        ),
      },
    });
    expect(absolution.find('.prayer-initial-cross').exists()).toBe(false);
    expect(absolution.get('p').text()).toContain('✠ He pardons and absolves');
  });

  it('keeps the space before a canticle asterisk', () => {
    const wrapper = mount(OfficeCongregation, {
      props: {
        line: line('My soul magnifies the Lord, *', {
          line_type: 'congregation',
          indented: 'hangingIndent',
        }),
      },
    });
    expect(wrapper.find('strong').text()).toBe(
      '✠ My soul magnifies the Lord,\u00a0*'
    );
  });

  // The audio player wraps each word of the page in a span of its own.
  it.each([
    [
      OfficeLeaderDialogue,
      'O Lord, open our lips;',
      'O Lord, ✠ open our lips;',
    ],
    [
      OfficeCongregation,
      'the resurrection of the body,',
      'the resurrection ✠ of the body,',
    ],
  ])(
    'can be turned on and off once the audio player has marked the words (%#)',
    async (component, plain, marked) => {
      displayState.signOfTheCross = false;
      const wrapper = mount(component, { props: { line: line(plain) } });
      const words = () => wrapper.findAll('p').at(-1).element;
      const wrapWords = () => {
        const walker = document.createTreeWalker(
          words(),
          window.NodeFilter.SHOW_TEXT
        );
        const texts = [];
        while (walker.nextNode()) texts.push(walker.currentNode);
        for (const text of texts) {
          for (const word of [...text.data.matchAll(/\p{L}+/gu)].reverse()) {
            const range = document.createRange();
            range.setStart(text, word.index);
            range.setEnd(text, word.index + word[0].length);
            const span = document.createElement('span');
            span.className = 'audio-word';
            range.surroundContents(span);
          }
        }
      };
      wrapWords();
      displayState.signOfTheCross = true;
      await nextTick();
      expect(words().textContent.trim()).toBe(marked);
      wrapWords();
      displayState.signOfTheCross = false;
      await nextTick();
      expect(words().textContent.trim()).toBe(plain);
    }
  );

  it('leaves lines that take no cross as they were', () => {
    const wrapper = mount(OfficeLeader, {
      props: { line: line('Let us bless the Lord.') },
    });
    expect(wrapper.find('.sign-of-the-cross').exists()).toBe(false);
    expect(wrapper.text()).toBe('Let us bless the Lord.');
  });
});

describe('the places a reader can add', () => {
  beforeEach(() => {
    displayState.signOfTheCross = true;
  });
  afterEach(() => {
    displayState.signOfTheCross = false;
  });
  const shown = (lines, name) =>
    markCrossLines(lines, name).map((l) => shownContent(l));

  it('start off, and each marks its own words when turned on', () => {
    const cases = [
      [
        'trinity',
        'Glory be to the Father, and to the Son, and to the Holy Spirit; *',
        '✠ Glory be to the Father, and to the Son, and to the Holy Spirit; *',
      ],
      [
        'gospel',
        'A reading from the Gospel of our Lord Jesus Christ according to St. John, beginning with the first chapter, the first verse',
        '✠ A reading from the Gospel of our Lord Jesus Christ according to St. John, beginning with the first chapter, the first verse',
      ],
      [
        'gospel',
        'The Holy Gospel of our Lord Jesus Christ according to St. Mark',
        '✠ The Holy Gospel of our Lord Jesus Christ according to St. Mark',
      ],
      [
        'creed_life',
        'and the life everlasting. Amen.',
        'and ✠ the life everlasting. Amen.',
      ],
      [
        'lords_prayer',
        'and deliver us from evil.',
        'and ✠ deliver us from evil.',
      ],
      [
        'lords_prayer',
        'but deliver us from evil.',
        'but ✠ deliver us from evil.',
      ],
      [
        'departed_and_passion',
        'To grant to all the faithful departed eternal life and peace,',
        'To grant to all the faithful departed ✠ eternal life and peace,',
      ],
      [
        'departed_and_passion',
        'may by his Cross and passion be brought to the glory of his resurrection;',
        'may ✠ by his Cross and passion be brought to the glory of his resurrection;',
      ],
      [
        'trinity',
        'we sing your praises, O God: Father, Son, and Holy Spirit.',
        'we sing your praises, O God: ✠ Father, Son, and Holy Spirit.',
      ],
      [
        'trinity',
        'Let us bless the Lord: the Father, the Son, and the Holy Ghost; *',
        'Let us bless the Lord: ✠ the Father, the Son, and the Holy Ghost; *',
      ],
      [
        'first_and_last',
        'The Lord Almighty grant us a peaceful night and a perfect end.',
        '✠ The Lord Almighty grant us a peaceful night and a perfect end.',
      ],
      ['first_and_last', 'Let us bless the Lord.', '✠ Let us bless the Lord.'],
      [
        'first_and_last',
        'Alleluia, alleluia. Let us bless the Lord.',
        '✠ Alleluia, alleluia. Let us bless the Lord.',
      ],
      [
        'first_and_last',
        'May the God of hope fill us with all joy and peace in believing through the power of the Holy Spirit. ',
        '✠ May the God of hope fill us with all joy and peace in believing through the power of the Holy Spirit. ',
      ],
    ];
    for (const [key, text, marked] of cases) {
      displayState.signOfTheCrossPlaces = {};
      expect(withCross(text), `${key}, to start`).toBeNull();
      only(key);
      expect(withCross(text), key).toBe(marked);
    }
  });

  it('leaves the usual marks where they were when every place is on', async () => {
    await setEveryPlace();
    for (const [text, marked] of [
      [
        'The almighty and merciful Lord, Father, Son, and Holy Spirit, bless us and keep us, this night and evermore.',
        '✠ The almighty and merciful Lord, Father, Son, and Holy Spirit, bless us and keep us, this night and evermore.',
      ],
      ['O Lord, open our lips;', 'O Lord, ✠ open our lips;'],
      ['the resurrection of the body,', 'the resurrection ✠ of the body,'],
      ['My soul magnifies the Lord, *', '✠ My soul magnifies the Lord, *'],
    ]) {
      expect(withCross(text)).toBe(marked);
    }
  });

  it('leaves a usual place unmarked once turned off', async () => {
    const magnificat = 'My soul magnifies the Lord, *';
    expect(withCross(magnificat)).toBe(`✠ ${magnificat}`);
    await setPlace(
      PLACES.find(({ key }) => key === 'gospel_canticles'),
      false
    );
    expect(withCross(magnificat)).toBeNull();
    expect(withCross('Our help is in the Name of the Lord;')).toMatch(/^✠/);
  });

  it('takes the opening sentence’s mark from its own place alone', () => {
    only('opening_versicles');
    const lines = [line('The Lord is in his holy temple.')];
    expect(shown(lines, 'Opening Sentence')).toEqual([
      'The Lord is in his holy temple.',
    ]);
  });

  it('marks “O God, make speed” after “open our lips” for its own place', () => {
    const preces = [
      line('O Lord, open our lips;', { line_type: 'leader_dialogue' }),
      line('O God, make speed to save us;', { line_type: 'leader_dialogue' }),
    ];
    only('make_speed_preces');
    expect(shown(preces, 'Preces')).toEqual([
      'O Lord, open our lips;',
      '✠ O God, make speed to save us;',
    ]);
  });

  it('marks the lay prayer for pardon in the confession, not as a collect', () => {
    const prayers = [
      'Grant to your faithful people, merciful Lord, pardon and peace; that we may be cleansed from all our sins.',
      'Grant, we beseech thee, merciful Lord, to thy faithful people pardon and peace, that we may be cleansed from all our sins.',
    ];
    only('lay_absolution');
    for (const prayer of prayers) {
      expect(shown([line(prayer)], 'Confession of Sin')).toEqual([
        prayer.replace('pardon and peace', '✠ pardon and peace'),
      ]);
      expect(shown([line(prayer)], 'Collect(s) of the Day')).toEqual([prayer]);
    }
  });

  it('marks every canticle at its first words, after any antiphon', () => {
    const said = (content) => line(content, { line_type: 'congregation' });
    const canticle = [
      line('Cantemus Domino', { line_type: 'heading' }),
      said(''),
      said('I will sing to the Lord, for he is lofty and uplifted; *'),
      said('the horse and its rider has he hurled into the sea.'),
    ];
    only('canticles');
    expect(shown(canticle, 'First Canticle')[2]).toMatch(/^✠ I will sing/);
    expect(shown(canticle, 'First Canticle')[3]).not.toContain('✠');
    expect(shown(canticle, 'Psalms')[2]).not.toContain('✠');
    const antiphon = said('O come, thou Wisdom from on high.');
    const withAntiphon = shown(
      [antiphon, ...canticle, antiphon],
      'First Canticle'
    );
    expect(withAntiphon[0]).not.toContain('✠');
    expect(withAntiphon[3]).toMatch(/^✠ I will sing/);
    expect(shown([said('We praise you, O God; *')], 'First Canticle')).toEqual([
      '✠ We praise you, O God; *',
    ]);
    // Off, the Gospel canticles keep their own mark.
    only('gospel_canticles');
    expect(
      shown([said('My soul magnifies the Lord, *')], 'First Canticle')
    ).toEqual(['✠ My soul magnifies the Lord, *']);
  });

  it('are kept on the device, and reset with the setting', async () => {
    await setPlace(
      PLACES.find(({ key }) => key === 'first_and_last'),
      true
    );
    expect(JSON.parse(saved.get('signOfTheCrossPlaces'))).toEqual({
      first_and_last: true,
    });
    displayState.signOfTheCrossPlaces = {};
    await loadDisplayPreferences();
    expect(displayState.signOfTheCrossPlaces).toEqual({ first_and_last: true });
    await DEVICE_SETTINGS.find(
      ({ name }) => name === 'sign_of_the_cross'
    ).restore();
    expect(displayState.signOfTheCross).toBe(false);
    expect(displayState.signOfTheCrossPlaces).toEqual({});
    // Anything unreadable is as good as nothing.
    for (const bad of ['{', 'null', '{"trinity":"yes"}']) {
      await DynamicStorage.setItem('signOfTheCrossPlaces', bad);
      await loadDisplayPreferences();
      expect(displayState.signOfTheCrossPlaces, bad).toEqual({});
    }
  });
});

describe('the checkboxes under the switch', () => {
  const mountPlaces = () =>
    mount(SignOfTheCrossPlaces, {
      global: {
        components: { UiButton, UiCheckbox, UiDisclosure },
      },
    });

  it('list every place, with the usual ones checked', () => {
    const wrapper = mountPlaces();
    const boxes = wrapper.findAll('input[type="checkbox"]');
    expect(boxes).toHaveLength(PLACES.length);
    expect(boxes.map((box) => box.element.checked)).toEqual(
      PLACES.map((place) => Boolean(place.usual))
    );
    const usual = PLACES.filter((place) => place.usual).length;
    expect(wrapper.text()).toContain(`${usual} of ${PLACES.length}`);
  });

  it('turn a place on, mark all, and go back to the usual ones', async () => {
    const wrapper = mountPlaces();
    const last = PLACES.find(({ key }) => key === 'first_and_last');
    const boxes = wrapper.findAll('input[type="checkbox"]');
    await boxes[PLACES.indexOf(last)].setValue(true);
    expect(isPlaceOn(last)).toBe(true);
    const [all, usual] = wrapper.findAll('button');
    await all.trigger('click');
    expect(PLACES.every(isPlaceOn)).toBe(true);
    await usual.trigger('click');
    expect(isPlaceOn(last)).toBe(false);
    await setEveryPlace();
    expect(PLACES.every(isPlaceOn)).toBe(true);
  });
});
