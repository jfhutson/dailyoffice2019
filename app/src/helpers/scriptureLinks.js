/*
  Links for lists of references such as "2 Cor 1:3; 6:17-18; cf. Ps 32" (the
  commentary notes), to the passage in the reader's translation on the same
  sites as the readings (components/Reading.vue).
*/
const BOOKS = {
  Gen: 'Genesis',
  Ex: 'Exodus',
  Lev: 'Leviticus',
  Num: 'Numbers',
  Deut: 'Deuteronomy',
  Josh: 'Joshua',
  Jud: 'Judges',
  Ruth: 'Ruth',
  Sam: 'Samuel',
  Kings: 'Kings',
  Chron: 'Chronicles',
  Ezra: 'Ezra',
  Neh: 'Nehemiah',
  Job: 'Job',
  Ps: 'Psalm',
  Prov: 'Proverbs',
  Eccles: 'Ecclesiastes',
  Song: 'Song of Solomon',
  Is: 'Isaiah',
  Jer: 'Jeremiah',
  Lam: 'Lamentations',
  Ezek: 'Ezekiel',
  Dan: 'Daniel',
  Hos: 'Hosea',
  Joel: 'Joel',
  Amos: 'Amos',
  Jonah: 'Jonah',
  Mic: 'Micah',
  Hab: 'Habakkuk',
  Zeph: 'Zephaniah',
  Hag: 'Haggai',
  Zech: 'Zechariah',
  Mal: 'Malachi',
  Matt: 'Matthew',
  Mark: 'Mark',
  Luke: 'Luke',
  John: 'John',
  Acts: 'Acts',
  Rom: 'Romans',
  Cor: 'Corinthians',
  Gal: 'Galatians',
  Eph: 'Ephesians',
  Phil: 'Philippians',
  Col: 'Colossians',
  Thess: 'Thessalonians',
  Tim: 'Timothy',
  Tit: 'Titus',
  Philem: 'Philemon',
  Heb: 'Hebrews',
  James: 'James',
  Pet: 'Peter',
  Jude: 'Jude',
  Rev: 'Revelation',
};

/** Where to read a passage in a translation, a value of `bible_translation`. */
export function passageUrl(citation, translation) {
  const passage = encodeURIComponent(citation);
  if (translation === 'esv') return `https://www.esv.org/${passage}/`;
  if (['sigao', 'znsigao'].includes(translation)) {
    // This site has no addresses for single passages.
    return `https://www.ccreadbible.org/chinesebible/${translation}`;
  }
  return `https://www.biblegateway.com/passage/?search=${passage}&version=${translation.toUpperCase()}`;
}

/**
 * The references of a list, each as { text, citation, allusion }: the text as
 * printed, and the whole citation, since a book's name is not repeated. The
 * citation is null for a book that is not in BOOKS. Those after "cf." are
 * allusions; "cf. " itself is not in the text.
 */
export function splitReferences(references) {
  let book = null;
  let allusion = false;
  return references.split('; ').map((item) => {
    allusion ||= item.startsWith('cf. ');
    const text = item.replace(/^cf\. /, '');
    const [, number, name, place] = /^([123] )?([A-Z][a-z]+ )?(.*)$/.exec(text);
    if (name) {
      const full = BOOKS[name.trim()];
      book = full ? `${number || ''}${full}` : null;
    }
    return { text, citation: book && `${book} ${place}`, allusion };
  });
}
