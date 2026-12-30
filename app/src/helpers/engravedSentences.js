/*
  Which engraving opens which opening sentence, grace or blessing, in the
  engraved style. The Illustrated Book of Common Prayer (New York, 1843) has
  letters of its own for "The Lord is in his holy temple" and for the Grace,
  and opens its Easter Epistle with "If ye then be risen with Christ". Each of
  the others has the letter of another text, whose scene suits the sentence.
  They are known by their first words, in contemporary and in traditional
  English. Of the pictures named, the first with the text's own first letter
  opens it.

  The book has few pictures in F and H, and none that suits these: "Honor the
  Lord with your wealth", "Fear not", "For I acknowledge my faults" and "For
  Christ has entered" keep a Lombardic capital.
*/
const SENTENCES = [
  // Morning Prayer
  [/^Is it nothing to you/, ['30']], // the mourners in the dark
  [/^Repent/, ['advent-4-epistle']],
  [/^Turn (your|thy) face from my sins/, ['ash-wednesday-supplication']],
  // The cross above those who pray; or Paul, stoned for following it
  [/^If anyone would come after me/, ['nicene-creed']],
  [/^Whosoever will come after me/, ['lent-1-epistle']],
  // John the Baptist; or Peter, preaching
  [/^In the wilderness prepare/, ['christmas-gospel']],
  [/^Prepare ye the way/, ['easter-monday-epistle']],
  // Paul, a prisoner for the Gentiles
  [/^(For from|From) the rising of the sun/, ['epiphany-epistle']],
  // Stephen, who saw the heavens opened, and Jesus there
  [
    /^(Since|Seeing) then (that )?we have a great high priest/,
    ['st-stephen-epistle'],
  ],
  // Paul, a witness on his way to the ends of the earth
  [/^(You will|Ye shall) receive power/, ['quinquagesima-epistle']],
  [/^Holy, holy, holy/, ['55']], // wings, as the seraphim have
  [/^If (then you|ye then)\b/, ['easter-epistle']],
  [/^Grace (be un)?to you and peace/, ['deus-misereatur']],
  [/^I was glad when they said/, ['122']],
  [/^Let the words of my mouth/, ['trinity-18-collect']],
  [/^The Lord is in his holy temple/, ['sentences']],
  [/^O send out (your|thy) light/, ['jubilate']],
  [/^Thus (says the One who is high|saith the high)/, ['97']],
  [/^The hour (is coming|cometh)/, ['evening-sentences']],

  // Evening Prayer
  [/^The Lord by wisdom/, ['65']], // the mountains and the sea
  [/^All we like sheep/, ['easter-2-collect']],
  [/^To the Lord our God belong/, ['ash-wednesday-epistle']],
  [/^I acknowledge my transgressions/, ['40']],
  [/^If we say (that )?we have no sin/, ['nicene-creed']],
  // One who watches in prayer; or the women who keep watch at the tomb
  [/^Therefore stay awake/, ['ascension-1-epistle']],
  [/^Watch ye therefore/, ['easter-even-gospel']],
  [/^Behold, the (dwelling place|tabernacle) of God/, ['epiphany-6-epistle']],
  // Foreigners made welcome; or the man of Ethiopia
  [/^Nations shall come/, ['st-thomas-epistle']],
  [/^And the Gentiles shall come/, ['easter-1-collect']],
  [/^The Spirit and the bride/i, ['whitmonday-epistle']], // water, for all
  [/^There is a river/, ['125']],
  // From the same chapter: "Christ being come an high priest"
  [/^Christ is not entered/, ['lent-5-epistle']],
  [/^Thanks be to God, (who|which)/, ['easter-gospel']],
  [/^Jesus spoke to them/, ['lent-5-gospel']],
  [/^Then spake Jesus again/, ['119-nun']], // a light above the sea
  [/^Lord, I have loved the habitation/, ['15']],
  [/^Let my prayer be set forth/, ['3']], // hands lifted up
  [/^O worship the Lord in the beauty/, ['47']],
  [/^I will thank the Lord for giving/, ['145']],

  // Family Prayer and Compline
  [/^O Lord, open (thou )?my lips/, ['venite']],
  [/^Blessed be the God and Father of our Lord/, ['trinity-23-epistle']],
  [/^How excellent is (your|thy) mercy/, ['17']], // the shadow of the wings
  [/^I will lay me down in peace/, ['121']],
  [/^The Lord Almighty grant us/, ['23']],
  [/^The almighty and merciful Lord/, ['evening-grace']],

  // The graces that take turns with that of our Lord Jesus Christ, which is
  // in prayerInitials.js
  [/^May the God of hope/, ['easter-tuesday-epistle']], // Paul, preaching
  [/^Glory to God whose power/, ['gloria-in-excelsis']],
];

/** The names of the engravings that suit a sentence, by its first words. */
export function sentencePictures(text) {
  const words = String(text || '').trim();
  return SENTENCES.find(([opening]) => opening.test(words))?.[1] || [];
}
