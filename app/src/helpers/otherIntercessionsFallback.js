/*
  TEST SITE ONLY. The rubric after the collects of Midday Prayer and Compline,
  "Silence may be kept, and other intercessions and thanksgivings may be
  offered" (BCP 2019, pp. 38 and 64), is sent by the server
  (other_intercessions_rubric in office/api/views/index.py), but the test site
  talks to the live server, which leaves it out. Until it doesn't, this adds
  the rubric in the app.
*/
export const RUBRICS = {
  english:
    'Silence may be kept, and other intercessions and thanksgivings may be offered.',
  spanish:
    'Se puede guardar silencio, y se pueden ofrecer otras intercesiones y acciones de gracias.',
  'chinese-traditional': '可靜默片刻，亦可獻上其他代禱及感恩。',
};

// The section that follows the collects, by the server's name for it.
const NEXT = { midday_prayer: 'Conclusion', compline: 'Nunc Dimittis' };

/** The office's modules with the rubric ending the section before `NEXT`. */
export function withOtherIntercessions(modules, { office, settings } = {}) {
  const next = NEXT[office];
  const content = RUBRICS[settings?.display_language || 'english'];
  if (!next || !content || !Array.isArray(modules)) return modules;
  const at = modules.findIndex((module) => module?.name === next) - 1;
  const lines = modules[at]?.lines;
  if (!lines || lines.some((line) => line.content === content)) return modules;
  const rubric = {
    content,
    line_type: 'rubric',
    indented: false,
    preface: null,
    extra_space_before: false,
    id: 'otherintercessions_test-site',
  };
  return modules.map((module, index) =>
    index === at ? { ...module, lines: [...lines, rubric] } : module
  );
}
