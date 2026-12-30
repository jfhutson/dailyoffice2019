// A little of the API's grouped_collects: two sections of the Prayer Book's
// Occasional Prayers, one that is not in it, and another category.
export const GROUPED_COLLECTS = [
  {
    uuid: 'occasional',
    key: 'occasional',
    name: 'Occasional Prayers',
    subcategories: [
      {
        uuid: 'church',
        key: 'church',
        name: 'The Church',
        collects: [
          {
            uuid: 'c1',
            number: 1,
            title: 'For the Universal Church',
            text: '<p>O God of unchangeable power and eternal light: Look favorably on your whole Church. <strong>Amen.</strong></p>',
            traditional_text:
              '<p>O God of unchangeable power and eternal light: Look favorably upon thy whole Church. <strong>Amen.</strong></p>',
            attribution: '',
          },
          {
            uuid: 'c2',
            number: 2,
            title: 'For the Universal Church',
            text: '<p>Gracious Father, we pray for your holy Catholic Church. Where it is corrupt, purify it. <strong>Amen.</strong></p>',
            // As the API has it, with closing tags that nothing opened.
            traditional_text:
              '<p></em>O gracious Father, we humbly beseech thee for thy holy Catholic Church. </strong> <strong>Amen.</strong></p>',
            attribution: 'William Laud',
          },
        ],
      },
      {
        uuid: 'thanksgivings',
        key: 'thanksgivings',
        name: 'Thanksgivings',
        collects: [
          {
            uuid: 'c116',
            number: 116,
            title: 'A Litany of Thanksgiving',
            text: '<p>For our daily food and drink, our homes &amp; families,<br/>\n<strong>We thank you, Lord.</strong></p>',
            traditional_text: '',
            attribution: '',
          },
        ],
      },
      {
        uuid: 'pandemic',
        key: 'pandemic',
        name: 'In the Time of Pandemic',
        collects: [
          {
            uuid: 'plague',
            number: null,
            title: 'Prayer for the Great Plague of 1665',
            text: '<p>O most gracious God.</p>',
            traditional_text: '<p>O most gracious God.</p>',
            attribution: '',
          },
        ],
      },
    ],
  },
  {
    uuid: 'year',
    key: 'year',
    name: 'Collects of the Christian Year',
    subcategories: [
      {
        uuid: 'advent',
        key: 'advent',
        name: 'Advent',
        collects: [
          {
            uuid: 'a1',
            number: 1,
            title: 'Advent I',
            text: '<p>Almighty.</p>',
          },
        ],
      },
    ],
  },
];
