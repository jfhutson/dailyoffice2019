// TEST SITE ONLY: tests for helpers/dropCapFallback.js.
import { describe, expect, it } from 'vitest';
import { guessedDropCapLines } from '@/helpers/dropCapFallback';

const heading = (content) => ({ content, line_type: 'heading' });
const rubric = (content) => ({ content, line_type: 'rubric' });
const leader = (content, indented = false) => ({
  content,
  line_type: 'leader',
  indented,
});
const people = (content, indented = false) => ({
  content,
  line_type: 'congregation',
  indented,
});
const versicle = (content) => ({ content, line_type: 'leader_dialogue' });
const response = (content) => ({ content, line_type: 'congregation_dialogue' });
const guessed = (lines, name) =>
  [...guessedDropCapLines(lines, name)].sort((a, b) => a - b);

describe('guessedDropCapLines', () => {
  it('opens the first spoken line after a heading', () => {
    expect(
      guessed([
        heading('Opening Sentence'),
        leader('The Lord is in his holy temple;'),
        { content: 'Habakkuk 2:20', line_type: 'citation' },
      ])
    ).toEqual([1]);
  });

  it('opens the collects of Midday Prayer, after the versicles and an Amen', () => {
    expect(
      guessed(
        [
          heading('The Prayers'),
          versicle('I will bless the Lord at all times.'),
          response('His praise shall continually be in my mouth.'),
          leader('Lord, have mercy upon us', 'hanging'),
          rubric('Officiant and People'),
          people('Our Father, who art in heaven,', 'hangingIndent'),
          people('for ever and ever. Amen.', 'indent'),
          versicle('O Lord, hear our prayer'),
          response('And let our cry come to you.'),
          versicle('Let us pray.'),
          { line_type: 'spacer' },
          leader('Blessed Savior, at this hour you hung upon the cross,'),
          people('Amen.'),
          { line_type: 'spacer' },
          leader('Father of all mercies, you revealed your boundless'),
          people('Amen.'),
        ],
        'Prayers'
      )
    ).toEqual([1, 5, 11, 14]);
  });

  it('leaves the Kyrie and the lines of a prayer plain', () => {
    expect(
      guessed([
        heading('The Prayers'),
        versicle('Let us pray.'),
        leader('Lord, have mercy upon us', 'hanging'),
        people('Christ, have mercy upon us', 'hanging'),
      ])
    ).toEqual([1]);
  });

  it('leaves the psalms to the app', () => {
    expect(
      guessed(
        [heading('Psalm 23'), leader('The Lord is my shepherd', 'hanging')],
        'Psalms'
      )
    ).toEqual([]);
  });
});
