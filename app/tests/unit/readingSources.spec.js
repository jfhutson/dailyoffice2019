import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import OfficeHeading from '@/components/OfficeHeading.vue';
import OfficeLines from '@/components/OfficeLines.vue';
import ReadingsSource from '@/components/ReadingsSource.vue';
import { OTHER_YEAR_RULE, serviceSource } from '@/helpers/readingSources';

const NAME = '1979 Daily Office Lectionary';
const OTHER_YEAR = '(at Evening Prayer the first lesson is the other year’s)';
const EVENING = [
  `${NAME}, Year One: December 29`,
  `${NAME}, Year Two: December 29 ${OTHER_YEAR}`,
  `${NAME}, Year One: December 29`,
];

describe('the head of the Readings page', () => {
  const service = (lectionary, ...readings) => ({
    lectionary,
    readings: readings.map(([name, source, cycle = null]) => ({
      full: { name, source, cycle },
    })),
  });

  it('has the year and day once, and the lesson of the other year', () => {
    const evening = service(
      NAME,
      ['The Psalm', EVENING[0]],
      ['The First Lesson', EVENING[1]],
      ['The Second Lesson', EVENING[2]]
    );
    expect(serviceSource(evening, '30')).toEqual({
      lectionary: NAME,
      day: 'Year One: December 29',
      others: [{ text: 'The First Lesson: Year Two', rule: OTHER_YEAR_RULE }],
    });
  });

  it('explains the lesson of the other year, but not in the book', async () => {
    const props = {
      lectionary: NAME,
      others: [
        { text: 'The First Lesson: Year Two', rule: 'Because' },
        { text: 'The Psalms: Proper Psalms', rule: '' },
      ],
    };
    const head = mount(ReadingsSource, { props: { ...props, tooltips: true } });
    expect(head.findAll('button')).toHaveLength(1);
    await head.get('button').trigger('click');
    expect(head.get('[role=tooltip]').text()).toBe('Because');
    head.unmount();
    const book = mount(ReadingsSource, { props });
    expect(book.find('button').exists()).toBe(false);
    expect(book.text()).toContain('The First Lesson: Year Two');
  });

  it('names the 2019 lectionary, and the cycle of psalms shown', () => {
    const own = 'BCP 2019 Daily Office Lectionary';
    const thirty = 'BCP 2019 Psalter, 30-day cycle: day 29';
    const sixty = 'BCP 2019 Psalter, 60-day cycle';
    const daily = service(
      null,
      ['The Psalms', thirty, '30'],
      ['The Psalm', sixty, '60'],
      ['The First Lesson', own],
      ['The Second Lesson', own]
    );
    expect(serviceSource(daily, '60')).toEqual({
      lectionary: own,
      day: '',
      others: [{ text: `The Psalm: ${sixty}`, rule: '' }],
    });
    expect(serviceSource(daily, '30').others).toEqual([
      { text: `The Psalms: ${thirty}`, rule: '' },
    ]);
  });

  it('is empty without sources', () => {
    const nothing = { lectionary: '', day: '', others: [] };
    expect(serviceSource(undefined, '30')).toEqual(nothing);
    expect(serviceSource(service(null, ['The Psalm']), '30')).toEqual(nothing);
  });
});

describe('the tooltip', () => {
  const line = { content: 'The First Lesson', source: 'From here' };

  it('opens and closes, and leaves the heading its text', async () => {
    const heading = mount(OfficeHeading, { props: { line } });
    expect(heading.get('h2').text()).toBe('The First Lesson');
    const button = heading.get('button');
    await button.trigger('click');
    const tip = heading.get('[role=tooltip]');
    expect(tip.text()).toBe('From here');
    expect(button.attributes('aria-describedby')).toBe(tip.attributes('id'));
    await button.trigger('keydown', { key: 'Escape' });
    expect(heading.find('[role=tooltip]').exists()).toBe(false);
    await button.trigger('click');
    document.dispatchEvent(new window.Event('pointerdown'));
    await heading.vm.$nextTick();
    expect(heading.find('[role=tooltip]').exists()).toBe(false);
    heading.unmount();
  });

  it('is only where it is asked for', () => {
    const modules = [
      { name: 'First Reading', lines: [{ ...line, line_type: 'heading' }] },
    ];
    const buttons = (props) =>
      mount(OfficeLines, { props: { modules, ...props } }).findAll('h2 button')
        .length;
    expect(buttons({ readingSources: true })).toBe(1);
    expect(buttons({})).toBe(0);
  });
});
