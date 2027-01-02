// @vitest-environment jsdom

import { flushPromises, mount } from '@vue/test-utils';
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import { nextTick } from 'vue';
import { createStore } from 'vuex';

import Collect from '@/components/Collect.vue';
import OfficeLines from '@/components/OfficeLines.vue';
import OfficeNoteReferences from '@/components/OfficeNoteReferences.vue';
import OfficeNote from '@/components/OfficeNote.vue';
import OfficeNoteSource from '@/components/OfficeNoteSource.vue';
import OfficeNoteText from '@/components/OfficeNoteText.vue';
import OfficePhraseNote from '@/components/OfficePhraseNote.vue';
import passages from '@/data/commentaryPassages';
import { PASSAGES, WORKS } from '@/data/commentaryWorks';
import {
  commentaryNotes,
  groupsOf,
  loadCommentaryNotes,
  notesForModules,
  phrasesOf,
} from '@/helpers/commentaryNotes';
import { displayState } from '@/helpers/displayPreferences';
import { noteOffsets, noteWidth } from '@/helpers/noteMargin';
import { passageUrl, splitReferences } from '@/helpers/scriptureLinks';

import canticleFixture from './canticles.fixture.json';

const line = (content, line_type = 'congregation') => ({ content, line_type });
const module = (name, ...lines) => ({ name, lines });
const ids = (modules) =>
  notesForModules(modules).map((notes) =>
    Object.fromEntries(Object.entries(notes).map(([i, n]) => [i, n.id]))
  );

const noteOf = (id) => commentaryNotes.value.find((note) => note.id === id);
const plugins = () => [createStore({ state: { settings: {} } })];
/** Every list of references: [{ note, verses, credits }] */
const allReferences = () =>
  commentaryNotes.value.flatMap((note) =>
    (note.phrases || [])
      .flatMap(({ references }) => references)
      .map((list) => ({ note, ...list }))
  );

const showSources = (wrapper) =>
  wrapper.find('.note-references__sources').trigger('click');

beforeAll(loadCommentaryNotes);

describe('commentary notes', () => {
  it('finds a text in contemporary and in traditional language', () => {
    for (const words of [
      'We praise you, O God; we acclaim you as Lord; *',
      'We praise thee, O God; we acknowledge thee to be the Lord. *',
    ]) {
      expect(
        ids([module('First Canticle', line('TE DEUM', 'heading'), line(words))])
      ).toEqual([{ 1: 'te-deum' }]);
    }
  });

  it('gives a changing text the note of its section, unless it has its own', () => {
    const day = (words) => [
      module(
        'Collect(s) of the Day',
        line('Collect of the Day', 'heading'),
        line(words, 'leader')
      ),
    ];
    expect(ids(day('Almighty God, draw our hearts to you'))).toEqual([
      { 1: 'collect-of-the-day' },
    ]);
    expect(ids(day('Stir up your power, O Lord, and come'))).toEqual([
      { 1: 'collect-the-fourth-sunday-in-advent' },
    ]);
  });

  it('gives an occasional prayer its own note, in either language', () => {
    for (const words of [
      'Almighty God, you have promised to hear the petitions of those who ask in the Name of your Son: Mercifully incline your ear to us as we make our prayers and supplications to you; and grant that what we ask faithfully, according to your will, we may obtain effectually, for the relief of our necessities and the setting forth of your glory; through Jesus Christ our Lord.',
      'Almighty God, who hast promised to hear the petitions of those who ask in the Name of thy Son: We beseech thee mercifully to incline thine ear to us who have now made our prayers and supplications unto thee; and grant that those things which we have asked faithfully according to thy will, may effectually be obtained, to the relief of our necessity, and to the setting forth of thy glory; through Jesus Christ our Lord.',
    ]) {
      const lines = [line(words, 'leader')];
      const [notes] = notesForModules([module('Collect', ...lines)]);
      expect(notes[0].id).toBe('prayer-100-for-the-answering-of-prayer');
      expect(phrasesOf(lines, notes)[0]).toHaveLength(3);
      expect(
        mount(OfficeNoteSource, { props: { note: notes[0] } }).text()
      ).toContain('1662, 1928 and 1979 Prayer Books');
    }
  });

  it('names the Prayer Book of another country, or the author', () => {
    const source = (words) => {
      const [{ 0: note }] = notesForModules([
        module('Collect', line(words, 'leader')),
      ]);
      return mount(OfficeNoteSource, { props: { note } }).text();
    };
    expect(
      source(
        'Almighty God, to whom we must account for all our powers and privileges: Guide and direct, we humbly pray, the minds of all those who are called to elect fit persons to serve.'
      )
    ).toMatch(/^1979 and Canadian 1918 Prayer Books/);
    expect(
      source(
        'Our God, in whom we trust: Strengthen us not to regard overmuch who is for us or who is against us, but to see to it that we be with you in everything we do. Amen.'
      )
    ).toContain('Thomas à Kempis');
  });

  it('says of an opening sentence why it is said, and since when', () => {
    const opening = (words, citation) =>
      notesForModules([
        module(
          'Opening Sentence',
          line('Opening Sentence', 'heading'),
          line(words, 'leader'),
          line(citation, 'citation')
        ),
      ])[0][1];
    const words = ({ origin }) =>
      origin.map(({ quote, ai }) => quote || ai).join(' ');

    const repent = opening('Repent, for the kingdom', 'MATTHEW 3:2');
    expect(words(repent)).toMatch(/Prayer Book of 1552.*confess/);
    expect(repent.passages).toEqual(['sentences']);

    // Not in the book of 1662, so without the commentary on its sentences
    const glad = opening('I was glad when they said', 'PSALM 122:1');
    expect(words(glad)).toMatch(/added this sentence in 1889/);
    expect(glad.passages).toBeUndefined();

    expect(opening('O Lord, open my lips', 'Psalm 51:15')).toBeUndefined();
  });

  it('gives each set of suffrages its own note', () => {
    for (const [words, id] of [
      ['O Lord, show your mercy upon us;', 'suffrages'],
      [
        'That this evening may be holy, good, and peaceful,',
        'suffrages-evening',
      ],
    ]) {
      expect(
        ids([
          module(
            'The Suffrages',
            line('The Suffrages', 'heading'),
            line(words, 'leader_dialogue')
          ),
        ])
      ).toEqual([{ 1: id }]);
    }
  });

  it('shows each note once, and none for headings or rubrics', () => {
    const grace = 'The grace of our Lord Jesus Christ, and the love of God';
    expect(
      ids([
        module('One', line(grace, 'rubric'), line(grace)),
        module('Two', line(grace)),
      ])
    ).toEqual([{ 1: 'the-grace' }, {}]);
  });

  it('gives each phrase of a text a note at its place, in both languages', () => {
    const office = (...texts) => {
      const lines = texts.map((text) => line(text));
      const [notes] = notesForModules([{ name: 'Confession', lines }]);
      return Object.entries(phrasesOf(lines, notes)).map(([i, phrases]) =>
        phrases.map((p) => [p.number, texts[i].slice(0, p.at)])
      );
    };
    expect(
      office(
        'Almighty and most merciful Father,',
        'we have erred and strayed from your ways like lost sheep.',
        'We have followed too much the devices and desires',
        'of our own hearts.'
      ).slice(0, 2)
    ).toEqual([
      [[1, 'Almighty and most merciful Father,']],
      [[2, 'we have erred and strayed from your ways like lost sheep.']],
    ]);
    // Several in one line, without the one that the office lacks
    const prayer =
      'Almighty and everlasting God, who alone workest great marvels: Send down upon our clergy and the congregations committed to their charge the life-giving Spirit of thy grace, shower them with the continual dew of thy blessing; through Jesus Christ our Lord.';
    const [places] = office(prayer);
    expect(places.map(([number]) => number)).toEqual([1, 2, 3, 4, 5]);
    expect(places[2][1]).toMatch(/Spirit of thy grace,$/);
    expect(places[4][1]).toBe(prayer);
  });

  it('places the phrases of an adapted text by the words that it keeps', () => {
    const [notes] = notesForModules([
      module(
        'Collect(s) of the Day',
        line(
          'Shed upon your Church, O Lord, the brightness of your light; that we, being illumined by the teaching of your apostle and evangelist John, may so walk in the light of your truth, that at length we may attain to the fullness of eternal life; through Jesus Christ our Lord.',
          'leader'
        )
      ),
    ]);
    expect(notes[0].id).toBe('collect-saint-john-the-evangelists-day');
    const references = [{ verses: 'Ps 1' }];
    const numbered = phrasesOf([line('One two. Three four.')], {
      0: {
        id: 'x',
        phrases: ['three', 'five', 'one'].map((word) => ({
          after: [word],
          references,
        })),
      },
    });
    expect(numbered[0].map(({ number, words }) => [number, words])).toEqual([
      [1, 'One'],
      [2, 'One two. Three'],
    ]);
  });

  it('has complete notes', () => {
    expect(new Set(commentaryNotes.value.map((n) => n.id)).size).toBe(
      commentaryNotes.value.length
    );
    for (const note of commentaryNotes.value) {
      const { id, title, books = [], original, texts = [] } = note;
      const { origin = [] } = note;
      const { quotes = [], phrases = [], passages: sections = [] } = note;
      const { further = [] } = note;
      expect(title, id).toBeTruthy();
      // The source, in whole sentences, or links to read about it
      expect(origin.length + further.length, id).toBeGreaterThan(0);
      for (const part of origin) {
        // Either quoted from a work, or marked as AI-generated
        expect(Boolean(part.quote), id).toBe(!part.ai);
        expect(part.text, id).toBeUndefined();
        if (part.quote) expect(part.quote, id).not.toMatch(/^\s|\s$/);
        else {
          expect(part.ai, id).toMatch(/^[A-Z“].*[.”]$/);
          // Words of our own can always be checked against a quotation, and
          // do not speak of the app, on which no work can say anything.
          expect(part.quotes?.length, id).toBeGreaterThan(0);
          for (const { text } of part.quotes) expect(text, id).toBeTruthy();
          expect(part.credits, id).toBeUndefined();
          expect(part.ai, id).not.toMatch(/this app/i);
        }
      }
      const credited = [
        ...books,
        ...texts,
        ...quotes,
        ...further,
        ...(original ? [original] : []),
        ...origin.flatMap(({ quote, quotes: rests = [], ...part }) => [
          ...(quote ? [part] : []),
          ...rests,
        ]),
      ];
      for (const { work } of credited) {
        expect(WORKS[work], `${id}: ${work}`).toBeTruthy();
      }
      for (const { after, references } of phrases) {
        expect(references.length, id).toBeGreaterThan(0);
        for (const words of after || []) {
          expect(words, id).toMatch(/^[a-z]+( [a-z]+)*$/);
        }
      }
      for (const words of note.opens || []) {
        expect(words).toMatch(/^[a-z ]+( … [a-z ]+)?$/);
      }
      for (const key of sections) {
        expect(PASSAGES[key], `${id}: ${key}`).toBeTruthy();
      }
    }
  });

  it('marks words of our own, with their quotation in a tooltip', async () => {
    const show = (id) =>
      mount(OfficeNoteSource, { props: { note: noteOf(id) } });
    const quoted = show('prayer-67-for-a-birthday');
    expect(quoted.text()).toMatch(/“This new prayer was written by .*Price\.”/);
    expect(quoted.text()).not.toContain('AI-generated');

    const wrapper = show('collect-the-first-sunday-after-trinity');
    const mark = wrapper.get('button');
    expect(mark.text()).toContain('AI-generated');
    const quotation = '“The Collect is from the Sacramentary of Gelasius.”';
    expect(wrapper.text()).not.toContain(quotation);
    await mark.trigger('click');
    expect(wrapper.text()).toContain(quotation);
    expect(wrapper.find('.note-ai__tip a').attributes('href')).toContain(
      'prayerbookitshis00danirich'
    );
    await mark.trigger('click');
    expect(wrapper.text()).not.toContain(quotation);

    // The short exhortation, with the rubric that allows it
    const bidding = show('bidding');
    await bidding.get('button').trigger('click');
    expect(bidding.text()).toContain('On any day not a Sunday');
  });

  it('copies no older Prayer Book', () => {
    for (const {
      id,
      books = [],
      texts = [],
      quotes = [],
    } of commentaryNotes.value) {
      for (const { name } of books) {
        expect(name, id).toMatch(/^((Canadian|English) )?\d{4}$/);
      }
      for (const { work } of [...texts, ...quotes]) {
        expect(WORKS[work].name, id).not.toMatch(/^The Book of Common Prayer/);
      }
    }
  });

  it('has commentary only on the text or its part of the service', () => {
    // Each passage is for one text; the first sentences share theirs.
    const users = {};
    for (const { id, passages: sections = [] } of commentaryNotes.value) {
      for (const key of sections) (users[key] ||= []).push(id);
    }
    expect(Object.keys(users).sort()).toEqual(Object.keys(PASSAGES).sort());
    for (const [key, ids_] of Object.entries(users)) {
      if (key === 'sentences') expect(ids_).toHaveLength(5);
      else expect(ids_, key).toHaveLength(1);
    }
  });

  it('puts quotations first, then allusions after "cf."', () => {
    // "Ps 51:15; 63:5; cf. 1 John 2:1-2", "Ps 32; 51", "Jude 24-25",
    // "Acts 11:27-12:3"
    const list =
      /^(cf\. )?((^|; |; cf\. |cf\. )([123] )?([A-Z][a-z]+ (of [A-Z][a-z]+ )?)?\d+(-\d+)?(:\d+(-\d+(:\d+)?)?(, \d+(-\d+)?)*)?)+$/;
    for (const { note, verses } of allReferences()) {
      expect(verses, note.id).toMatch(list);
      expect(verses.split('cf. ').length, note.id).toBeLessThan(3);
      // The book's name again after "cf."
      expect(verses, note.id).not.toMatch(/cf\. \d+(:|;|$)/);
    }
    // Also where several works are credited
    for (const { id, phrases = [] } of commentaryNotes.value) {
      for (const { references } of phrases) {
        const quoted = groupsOf(references).map((group) => group.quoted);
        expect(quoted, id).toEqual([...quoted].sort((a, b) => b - a));
      }
    }
  });

  it('has every canticle, but not on the appointed psalms', () => {
    for (const { slug, texts } of canticleFixture.canticles) {
      for (const lines of Object.values(texts)) {
        const [found] = notesForModules([{ name: 'Canticle', lines }]);
        expect(Object.keys(found), slug).toEqual(['0']);
        expect(slug.startsWith(found[0].id), slug).toBe(true);
      }
    }

    const lines = [
      {
        line_type: 'congregation',
        content: 'O sing unto the LORD a new song; *',
      },
    ];
    expect(notesForModules([{ name: 'Psalms', lines }])).toEqual([{}]);
  });

  /** The notes on the phrases of a collect, as [words before it, note] */
  const marked = (content) => {
    const lines = [line(content, 'leader'), line('Amen.')];
    const [notes] = notesForModules([module('Collect', ...lines)]);
    return (phrasesOf(lines, notes)[0] || []).map((phrase) => [
      content.slice(0, phrase.at).split(' ').slice(-2).join(' '),
      phrase,
    ]);
  };

  it('numbers a reference for a phrase after the words of the prayer', () => {
    for (const [prayer, words] of [
      [
        'Watch over thy child, N., O Lord, as his days increase; bless him and guide him, and keep him unspotted from the world. Strengthen him when he stands; comfort him when discouraged or sorrowful; raise him up if he fall; and in his heart may thy peace which passeth understanding abide all the days of his life; through Jesus Christ our Lord.',
        'passeth understanding',
      ],
      [
        'Watch over your child, N., O Lord, as his days increase; bless him and guide him, and keep him unspotted from the world. Strengthen him when he stands; comfort him when discouraged or sorrowful; raise him up if he falls; and in his heart may your peace which passes understanding abide all the days of his life; through Jesus Christ our Lord.',
        'passes understanding',
      ],
    ]) {
      const [[before, phrase], ...more] = marked(prayer);
      expect(more).toEqual([]);
      expect(before).toBe(words);
      expect(phrase.references[0].verses).toBe('Phil 4:7');
    }
  });

  it('numbers the references for a whole text at its end', async () => {
    const lines = [
      line('The Kyrie', 'heading'),
      line('Lord, have mercy upon us.'),
      line('Christ, have mercy upon us.'),
      line('Lord, have mercy upon us.'),
    ];
    const [notes] = notesForModules([module('The Prayers', ...lines)]);
    const found = phrasesOf(lines, notes);
    expect(Object.keys(found)).toEqual(['3']);
    const [phrase] = found[3];
    expect(phrase.at).toBe(lines[3].content.length);
    expect(phrase.words).toBeUndefined();
    expect(phrase.references[0].credits[0].work).toBe('references');
    const wrapper = mount(OfficePhraseNote, {
      props: { phrase, open: true },
      global: { plugins: [createStore({ state: { settings: {} } })] },
    });
    await showSources(wrapper);
    expect(wrapper.text()).toContain('(SPCK, 1839');
  });

  it('has no number where the office prints the citation', () => {
    const lines = [
      line('MAGNIFICAT', 'heading'),
      line('My soul magnifies the Lord, *'),
      line('to Abraham and his children for ever.'),
      line('Luke 1:46-55', 'citation'),
    ];
    const [notes] = notesForModules([module('First Canticle', ...lines)]);
    expect(notes[1].id).toBe('magnificat');
    expect(phrasesOf(lines, notes)).toEqual({});
  });

  it('puts "cf." once before the passages that a text does not quote', async () => {
    const wrapper = mount(OfficeNoteReferences, {
      props: {
        references: groupsOf([
          {
            verses: 'Ps 51:15; cf. Is 6:5; 7:1',
            credits: [{ work: 'references' }],
          },
          {
            verses: 'Rom 1:1; cf. Jer 1:6',
            credits: [{ work: 'shepherd', place: 'p. 1' }],
          },
        ]),
      },
      global: { plugins: plugins() },
    });
    const text = () => wrapper.text().replace(/\s+/g, ' ');
    expect(text()).toBe('Ps 51:15; Rom 1:1; cf. Is 6:5; 7:1; Jer 1:6');

    // The button where nothing can hover
    await showSources(wrapper);
    expect(text()).toBe(
      'Ps 51:15 (SPCK, 1839); Rom 1:1 (Shepherd, p. 1); cf. Is 6:5; 7:1 (SPCK, 1839); Jer 1:6 (Shepherd, p. 1)'
    );
    await showSources(wrapper);
    expect(text()).not.toContain('SPCK');

    // One that no work has
    await wrapper.setProps({ references: groupsOf([{ verses: 'cf. Ps 1' }]) });
    await showSources(wrapper);
    expect(text()).toBe('cf. Ps 1 (AI-generated)');
  });

  it('names the sources of a reference in its tooltip', async () => {
    vi.useFakeTimers();
    const wrapper = mount(OfficeNoteReferences, {
      props: {
        references: [
          {
            verses: 'Ps 40:13; 70:1',
            quoted: true,
            credits: [{ work: 'references' }],
          },
        ],
      },
      global: { plugins: [createStore({ state: { settings: {} } })] },
    });
    const verse = wrapper.findAll('.note-verse')[1];
    const tip = () => verse.find('.note-verse__tip');
    const enter = async (pointerType) => {
      const event = new Event('pointerenter');
      verse.element.dispatchEvent(Object.assign(event, { pointerType }));
      await vi.advanceTimersByTimeAsync(200);
    };
    await enter('touch');
    expect(tip().exists()).toBe(false);
    await enter('mouse');
    expect(tip().text()).toBe('SPCK, 1839');
    expect(tip().find('a').attributes('href')).toBe(WORKS.references.url);
    expect(verse.find('a').attributes('aria-describedby')).toBe(
      tip().attributes('id')
    );
    await verse.trigger('pointerleave');
    expect(tip().exists()).toBe(false);
    vi.useRealTimers();
  });

  it('says beside a text, not in its note, where Scripture is used', () => {
    const [[, phrase]] = marked(
      'O God, our times are in your hand: Look with favor, we pray.'
    );
    expect(phrase.references[0].verses).toBe('Ps 31:15');
    const note = commentaryNotes.value.find(
      ({ id }) => id === 'prayer-67-for-a-birthday'
    );
    const wrapper = mount(OfficeNoteText, { props: { note } });
    expect(wrapper.text()).not.toContain('Ps 31:15');
    expect(wrapper.text()).toContain('found through Lex Orandi');
  });

  it('has no number for words that a prayer no longer has', () => {
    const references = [{ verses: 'cf. Heb 7:25' }];
    expect(
      phrasesOf([line('We pray for your Church.')], {
        0: { id: 'x', phrases: [{ after: ['ever liveth'], references }] },
      })
    ).toEqual({});
  });

  it('credits the references beside the phrases to the book of 1839', async () => {
    const lines = [
      line('Almighty God, give us grace to cast away the works of', 'leader'),
      line('darkness, and put on the armor of light.', 'leader'),
    ];
    const [notes] = notesForModules([module('Collect', ...lines)]);
    const [phrase] = Object.values(phrasesOf(lines, notes)).flat();
    const wrapper = mount(OfficePhraseNote, {
      props: { phrase, open: true },
      global: { plugins: [createStore({ state: { settings: {} } })] },
    });
    await showSources(wrapper);
    const credit = wrapper.find('.note-credits a');
    expect(credit.text()).toBe('SPCK, 1839');
    expect(credit.attributes('title')).toContain('marginal references');
    expect(credit.attributes('href')).toBe(WORKS.references.url);
  });

  it('credits the references to the works that have them', () => {
    for (const { note, verses, credits } of allReferences()) {
      if (!credits) {
        // Only the antiphons, from the Bible itself
        expect(note.id).toMatch(/^antiphon-/);
        continue;
      }
      for (const { work, place, unit } of credits) {
        expect(WORKS[work], note.id).toBeDefined();
        if (work === 'lexorandi') {
          expect(place, verses).toContain('AI-generated');
          expect(unit, verses).toBeTruthy();
        }
      }
    }
  });

  it('names each passage once at a phrase', () => {
    for (const { id, phrases = [] } of commentaryNotes.value) {
      for (const { references } of phrases) {
        const shown = groupsOf(references).flatMap(({ verses }) =>
          splitReferences(verses).map(({ text, citation }) => citation || text)
        );
        expect(new Set(shown).size, id).toBe(shown.length);
      }
    }
  });

  it('marks the references of Lex Orandi itself as AI-generated', async () => {
    const lines = [
      line(
        'O God, the Father of all, whose Son commanded us to love our enemies:',
        'leader'
      ),
    ];
    const [phrase] = phrasesOf(lines, {
      0: noteOf('prayer-33-for-our-enemies'),
    })[0];
    const wrapper = mount(OfficePhraseNote, {
      props: { phrase, open: true },
      global: { plugins: plugins() },
    });
    await showSources(wrapper);
    expect(wrapper.text()).toContain(
      'Matt 5:44 (Lex Orandi, AI-generated, editor’s judgment)'
    );
    expect(wrapper.find('.note-credits a').attributes('href')).toMatch(
      /^https:\/\/lexorandi\.net\/scripture\/US1979\?unit=US1979\./
    );
  });

  it('names the Prayer Books that have the text', () => {
    const books = (id) => {
      const wrapper = mount(OfficeNoteSource, { props: { note: noteOf(id) } });
      const names = wrapper.find('.note-books');
      return names.exists() ? names.text() : null;
    };
    expect(books('collect-the-second-sunday-in-lent')).toBe('1662 Prayer Book');
    expect(books('collect-the-first-sunday-of-christmas')).toBe(
      '1928 and 1979 Prayer Books'
    );
    expect(books('collect-of-the-day')).toBe(null);
  });

  it('gives the Latin of the collects in English', () => {
    const translated = commentaryNotes.value.filter(
      ({ original, books, id }) =>
        original && books?.[0].name === '1662' && id.startsWith('collect-the-')
    );
    expect(translated.length).toBeGreaterThan(30);
    for (const { id, origin, texts } of translated) {
      expect(origin[0].ai, id).toMatch(
        /Sacramentar(y|ies), .*priest’s prayers/
      );
      expect(texts[0].label, id).toBe('The Latin in English');
      expect(texts[0].text, id).toMatch(/^[A-Z].*\.$/);
    }
  });

  it('gives a collect of a later Prayer Book its own note', () => {
    const noteOn = (content) =>
      notesForModules([
        {
          name: 'Collect(s) of the Day',
          lines: [{ line_type: 'leader', content }],
        },
      ])[0][0];
    const christmas = noteOn(
      'Almighty God, you have poured upon us the new light of your incarnate Word: Grant that this light'
    );
    expect(christmas.id).toBe('collect-the-first-sunday-of-christmas');
    expect(christmas.origin[0].ai).toContain('Sarum Missal');
    expect(christmas.original.work).toBe('gregorian');
    expect(christmas.texts[0].text).toContain('new light of thy incarnate');
    expect(christmas.books.map(({ name }) => name)).toEqual(['1928', '1979']);
    // The collects of saints who have none of their own, with a name in them
    expect(
      noteOn(
        'Almighty God, you gave your servant Thomas Aquinas special gifts of grace to understand'
      ).id
    ).toBe('collect-of-a-teacher-of-the-faith');
    expect(
      noteOn(
        'Almighty God, you gave your servants the martyrs of Japan boldness to confess the Name'
      ).id
    ).toBe('collect-of-a-martyr');
    // One with no more than links, as no work names its source
    const circumcision = noteOn(
      'Almighty God, your blessed Son fulfilled the covenant of circumcision for our sake'
    );
    expect(circumcision.id).toBe('collect-the-circumcision-and-holy-name');
    expect(circumcision.further.length).toBeGreaterThan(0);
    // One that has nothing of its own
    const general = noteOn(
      'Almighty God, whose wisdom and love are over all: Accept the prayers we offer for Canada'
    );
    expect(general.id).toBe('collect-of-the-day');
    expect(general.origin[0].ai).toMatch(/a collect summed up/);
  });

  it('has the collects of Evening Prayer, with a note on each phrase', () => {
    const lines = [
      'O God, the source of all holy desires, all good counsels, and all just works: Give to your servants that peace which the world cannot give, that our hearts may be set to obey your commandments, and that we, being defended from the fear of our enemies, may pass our time in rest and quietness; through the merits of Jesus Christ our Savior.',
      'Lighten our darkness, we beseech you, O Lord; and by your great mercy defend us from all perils and dangers of this night; for the love of your only Son, our Savior Jesus Christ.',
    ].map((content) => ({ line_type: 'leader', content }));
    const [notes] = notesForModules([{ name: 'Additional Collects', lines }]);
    expect(Object.values(notes).map(({ id }) => id)).toEqual([
      'evening-peace',
      'evening-perils',
    ]);
    const phrases = phrasesOf(lines, notes);
    expect(phrases[0].map(({ at }) => lines[0].content.slice(0, at))).toEqual(
      [
        /desires,$/,
        /counsels,$/,
        /works:$/,
        /cannot give,$/,
        /commandments,$/,
        /enemies,$/,
        /Savior\.$/,
      ].map((end) => expect.stringMatching(end))
    );
    expect(phrases[1].length).toBe(3);
  });

  it('shows the note on an antiphon where it is first said', () => {
    const antiphon = {
      line_type: 'leader',
      content: 'The earth is the Lord’s for he made it:',
    };
    const lines = [
      antiphon,
      { line_type: 'congregation', content: 'O come, let us adore him.' },
      antiphon,
    ];
    const [notes] = notesForModules([{ name: 'Invitatory', lines }]);
    expect(Object.keys(notes)).toEqual(['0']);
    expect(notes[0].id).toBe('antiphon-earth');
  });

  it('knows the book of every reference', () => {
    for (const { note, verses } of allReferences()) {
      for (const { text, citation } of splitReferences(
        verses.replace('cf. ', '')
      )) {
        // The sites with the passages lack the Apocrypha.
        if (/^(Tob|Wisd|Prayer) |^\d+:\d+(-\d+)?$/.test(text) && !citation)
          continue;
        expect(citation, `${note.id}: ${text}`).toBeTruthy();
      }
    }
  });

  it('gives each reference its whole citation, and its address', () => {
    const cited = (list) => splitReferences(list).map((r) => r.citation);
    expect(cited('2 Cor 1:3; 6:17-18; Ps 32; 51; Jude 24-25')).toEqual([
      '2 Corinthians 1:3',
      '2 Corinthians 6:17-18',
      'Psalm 32',
      'Psalm 51',
      'Jude 24-25',
    ]);
    expect(passageUrl('Psalm 86:5', 'esv')).toBe(
      'https://www.esv.org/Psalm%2086%3A5/'
    );
    expect(passageUrl('1 John 1:8-9', 'nrsvce')).toBe(
      'https://www.biblegateway.com/passage/?search=1%20John%201%3A8-9&version=NRSVCE'
    );
  });

  it('has the passages of commentary, with their footnotes', () => {
    expect(Object.keys(passages)).toEqual(Object.keys(PASSAGES));
    for (const [key, { paragraphs, notes = [] }] of Object.entries(passages)) {
      expect(WORKS[PASSAGES[key].work].author, key).toBeTruthy();
      const text = paragraphs.join('\n');
      const numbers = [...text.matchAll(/<sup>(\d+)<\/sup>/g)];
      expect(
        [...new Set(numbers.map(([, number]) => Number(number)))],
        key
      ).toEqual(notes.map(([number]) => number));
      const markup = [...paragraphs, ...notes.map(([, words]) => words)]
        .join('')
        .replace(/<(b|i|sup)>[^<]*<\/\1>|<br>|&amp;/g, '');
      expect(markup, key).not.toMatch(/[<>&]/);
    }
  });
});

describe('the place of a note', () => {
  it('uses the margin only when it is wide enough', () => {
    expect(noteWidth(1082, 1440)).toBe(302);
    expect(noteWidth(1322, 1920)).toBe(420);
    expect(noteWidth(1100, 1400)).toBe(244);
    expect(noteWidth(962, 1200)).toBe(0);
  });

  it('moves a note down that would run into the one above', () => {
    expect(
      noteOffsets([
        { top: 0, height: 100 },
        { top: 50, height: 100 },
        { top: 130, height: 50, space: 5 },
        { top: 400, height: 50 },
      ])
    ).toEqual([0, 70, 95, 0]);
  });
});

describe('notes in the office', () => {
  const modules = [
    module(
      'Preces',
      line('The Preces', 'heading'),
      line('Speaker', 'speaker'),
      line('O Lord, open our lips;', 'leader_dialogue')
    ),
  ];
  let wrapper;
  let store;
  const mountOffice = (props) =>
    mount(OfficeLines, { props, global: { plugins: [store] } });
  beforeEach(() => {
    store = createStore({ state: { settings: { bible_translation: 'kjv' } } });
    displayState.commentaryNotes = true;
  });
  afterEach(() => {
    wrapper?.unmount();
    displayState.commentaryNotes = false;
  });

  it('opens and closes a note above its text', async () => {
    wrapper = mountOffice({ modules, commentary: true });
    await nextTick();
    const button = wrapper.get('button');
    expect(button.attributes('aria-label')).toBe('Note: The responses');
    expect(wrapper.find('aside').exists()).toBe(false);
    await button.trigger('click');
    expect(button.attributes('aria-expanded')).toBe('true');
    expect(wrapper.get('.note-books').text()).toBe('1662 Prayer Book');
    expect(wrapper.get('.note-source').text()).toContain(
      'The first is taken from Psalm 51'
    );
    await button.trigger('click');
    expect(wrapper.find('aside').exists()).toBe(false);
  });

  it('loads a passage of commentary when it is opened', async () => {
    wrapper = mountOffice({ modules, commentary: true });
    await nextTick();
    await wrapper.get('button').trigger('click');
    const passage = wrapper
      .findAll('aside details')
      .find((d) => d.text().startsWith('Wheatly, Of the Responses'));
    expect(passage.text()).toBe('Wheatly, Of the Responses');
    passage.element.open = true;
    await passage.trigger('toggle');
    await vi.waitFor(() =>
      expect(passage.find('.note-body').exists()).toBe(true)
    );
    await flushPromises();
    expect(passage.text()).toMatch(/\(Wheatly, A Rational Illustration/);
    expect(passage.text()).toContain('29 Psalm li. 15.');
  });

  it('opens the note on a phrase from its number', async () => {
    wrapper = mountOffice({
      modules: [
        module(
          'Confession',
          line('Almighty and most merciful Father,'),
          line('we have erred and strayed from your ways like lost sheep.')
        ),
      ],
      commentary: true,
    });
    await nextTick();
    const number = wrapper.get('[id$="note-confession-1"]');
    // The number is not among the words, which the audio player follows.
    expect(number.attributes('data-number')).toBe('1');
    expect(number.element.closest('p').textContent).toBe(
      'Almighty and most merciful Father,'
    );
    expect(wrapper.find('.phrase-note__body').exists()).toBe(false);
    await number.trigger('click');
    expect(number.attributes('aria-expanded')).toBe('true');
    const note = wrapper.get('.phrase-note__body');
    expect(note.text()).toContain('cf. Ps 86:5; Is 63:16; Luke 6:36');
    // In the reader's translation, and in another when that changes
    const link = note.get('a');
    expect(link.attributes('href')).toMatch(
      /search=Psalm%2086%3A5&version=KJV$/
    );
    store.state.settings = { bible_translation: 'esv' };
    await nextTick();
    expect(link.attributes('href')).toMatch(/^https:\/\/www\.esv\.org\/Psalm/);
  });

  it('keeps the sign of the cross, the pause and the words beside the numbers', async () => {
    displayState.signOfTheCross = true;
    displayState.signOfTheCrossPlaces = { creed_body: true };
    const lines = [
      line('I believe in God, the Father almighty,'),
      line('the resurrection of the body,'),
    ];
    const canticle = [
      line('We praise you, O God; we acclaim you as Lord; *'),
      line('all creation worships you, the Father everlasting.'),
    ];
    wrapper = mount(OfficeLines, {
      props: {
        modules: [module('Creed', ...lines), module('Canticle', ...canticle)],
        commentary: true,
      },
    });
    await nextTick();
    const words = (id) =>
      wrapper
        .get(id)
        .element.closest('p')
        .textContent.replace(/\u00a0/g, ' ');
    expect(words('[id$="note-apostles-creed-2"]')).toBe(lines[0].content);
    expect(words('[id$="note-apostles-creed-3"]')).toBe(
      'the resurrection ✠ of the body,'
    );
    expect(words('[id$="note-te-deum-1"]')).toBe(canticle[0].content);
    displayState.signOfTheCross = false;
    displayState.signOfTheCrossPlaces = {};
  });

  it('folds the commentary in the margin under its own label', async () => {
    const width = vi
      .spyOn(document.documentElement, 'clientWidth', 'get')
      .mockReturnValue(1200);
    try {
      wrapper = mountOffice({
        modules: [
          module(
            'Confession',
            line('Almighty and most merciful Father,'),
            line('we have erred and strayed from your ways like lost sheep.')
          ),
        ],
        commentary: true,
      });
      await flushPromises();
      const note = wrapper.get('aside');
      const fold = note.get('details');
      expect(fold.get('summary').text()).toBe('Commentary');
      expect(fold.element.open).toBe(false);
      // The title and the source show without opening it, and only once.
      expect(note.get('.office-note__title').element.closest('details')).toBe(
        null
      );
      expect(note.findAll('.note-source')).toHaveLength(1);
      expect(fold.find('.note-source').exists()).toBe(false);
      expect(fold.text()).toContain('Wheatly, Of the Confession');
    } finally {
      width.mockRestore();
    }
  });

  it('gives no commentary label to a note without commentary', async () => {
    const width = vi
      .spyOn(document.documentElement, 'clientWidth', 'get')
      .mockReturnValue(1200);
    try {
      const note = {
        id: 'note-x',
        title: 'A prayer',
        phrases: [],
        units: ['US1928.x'],
      };
      wrapper = mount(OfficeNote, { props: { note } });
      await flushPromises();
      expect(wrapper.get('aside').text()).toContain('A prayer');
      expect(wrapper.text()).toContain('Lex Orandi');
      expect(wrapper.text()).not.toContain('Commentary');
    } finally {
      width.mockRestore();
    }
  });

  it('links the chapters on the text that are too long to quote', () => {
    const scan = 'https://archive.org/details';
    const compass = 'https://anglicancompass.com/the-history-of-the';
    for (const [id, urls] of [
      [
        'collect-the-first-sunday-of-advent',
        [
          `${scan}/collectsofdayexp01goul/page/n108`,
          `${scan}/commentuponcolle00jame_1/page/n12`,
          `${compass}-advent-collects/#h-the-first-sunday-in-advent`,
          'https://www.transfigurationchurch.org/collects/the-collect-for-the-first-sunday-of-advent',
          'https://saint-aelfric-customary.org/2018/12/03/the-advent-collect-a-breakdown/',
        ],
      ],
      [
        'midday-cross',
        [
          'https://anglicancompass.com/illumine-the-world-a-commentary-on-the-midday-collects/#h-collect-1-christ-on-the-cross',
          'https://saint-aelfric-customary.org/2020/12/17/the-midday-collects/',
        ],
      ],
      [
        'collect-christmas-eve',
        [
          `${compass}-christmas-collects/#h-christmas-eve`,
          'https://www.transfigurationchurch.org/collects/the-collect-for-the-nativity-of-our-lord-christmas-day-2-of-3',
        ],
      ],
    ]) {
      wrapper = mount(OfficeNoteText, { props: { note: noteOf(id) } });
      const links = wrapper.findAll('.note-further a');
      expect(links.map((link) => link.attributes('href'))).toEqual(urls);
    }
  });

  it('shows none in the book view, or when they are off', async () => {
    wrapper = mountOffice({ modules });
    expect(wrapper.find('.office-note').exists()).toBe(false);
    await wrapper.setProps({ commentary: true });
    expect(wrapper.find('.office-note').exists()).toBe(true);
    displayState.commentaryNotes = false;
    await nextTick();
    expect(wrapper.find('.office-note').exists()).toBe(false);
  });

  it('shows them on a collect in the library that has one', async () => {
    const collect = (text) => ({
      uuid: '1',
      title: 'A Collect',
      text: `<p>${text} <strong>Amen.</strong></p>`,
    });
    wrapper = mount(Collect, {
      props: {
        open: true,
        collect: collect('Shed upon your Church, O Lord, your light.'),
      },
      global: { plugins: [store] },
    });
    await flushPromises();
    expect(wrapper.get('.office-note button').attributes('aria-label')).toBe(
      'Note: Saint John the Evangelist’s Day'
    );
    await wrapper.get('.office-note button').trigger('click');
    const source = wrapper.get('.note-source');
    expect(source.text()).toContain('Leonine Sacramentary');
    expect(source.findAll('a').at(-1).attributes('href')).toBe(
      'https://archive.org/details/englishritebeing0001brig/page/n475'
    );
    expect(wrapper.get('.collect__text').text()).toMatch(
      /your light\.\s*Amen\.$/
    );
    await wrapper.setProps({ collect: collect('A prayer without a note.') });
    expect(wrapper.find('.office-note').exists()).toBe(false);
    expect(wrapper.get('.collect__text strong').text()).toBe('Amen.');
  });
});
