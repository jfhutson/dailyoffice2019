# Corrections to the older lectionary tables

The tables in `lectionary_rec2005.json`, `lectionary_1945.json` and `lectionary_1928.json` (read by
`office/historic_lectionaries.py`) follow the printed tables, with these changes. Where a printed citation
cannot be right (a verse or chapter that does not exist, a range that runs backwards, a book among the
lessons of another), it was corrected from the lessons of the days around it.

Every lesson and psalm of the three tables has been compared with the printed page: the REC table with the
church's own PDF of the book, the 1945 and 1928 tables with facsimiles.

## Throughout

- Citations are written in this app's style. "v. 18" and, in the 1945 table, a lone "ch:v" read to the end of
  the chapter. Half verses are read whole. Where alternatives are printed ("or"), the first is read; where a
  day has more than one printed set, the first set is read.
- Passages from the Apocrypha end where the chapter does in the ESV (Sirach 3 at verse 31), and Sirach 34 to
  36, which the tables number as the King James Version does, have the numbers of the ESV, the NRSV and the
  NAB: 34:21-35:5 (printed 34:18-35:3), 35:12-25 (35:10-19) and 36:1-22 (36:1-17). The Rest of Esther (KJV
  10:4-16:24) and the Song of the Three Children are given as "Additions to Esther" and "Prayer of Azariah",
  as elsewhere in this app.
- The psalms keep their printed numbers, which are also those of the app's traditional psalter. In the
  contemporary psalter some portions of Psalms 74 and 89 have others (`PSALTER_2019` in the module).
- Lessons for a condition ("After Septuagesima: Rom. 8:14-21") are under `when`, each time with the lesson
  that they are read with. The tables do not say which days they mean. The other lesson is always read in
  course at that time, which shows it: "After Septuagesima" is from the Monday after that Sunday until
  Easter; "In the week after Trinity" the six days after Trinity Sunday; "In the week of Trinity I" that
  Sunday and the six days after it; "Before" and "After Trinity III" the days before and after that Sunday.

## Reformed Episcopal Church, BCP 2005

- Joel 2:28-21 → Joel 2:28-32: misprint: the 21 and 32 of these two days are swapped
- Joel 3:1-3; 9-32 → Joel 3:1-3; 9-21: misprint: the 21 and 32 of these two days are swapped
- John 11:45-27 → John 11:45-57: misprint: the next day begins at John 12:1
- Rom. 3:21-14 → Rom. 3:21-31: misprint: the next day begins at Romans 4:1
- Acts 25:13-35 → Acts 25:13-27: misprint: the next lesson begins at Acts 26:1
- Judg. 2:6-24 → Judg. 2:6-23: misprint: Judges 2 ends at verse 23
- 2 Ki. 23:1-4, 11-14, 21-23 39-44 → 2 Ki. 23:1-4, 11-14, 21-23: the second lesson's last range wrapped into this cell
- Acts 27:1-20, 27-32, → Acts 27:1-20, 27-32, 39-44: its last range wrapped into the first lesson's cell
- "3[& 4]; 5": the bracketed Psalm 4 is left out

## 1945 lectionary (1928 BCP)

From the transcription at 1928commonprayer.org, corrected from the facsimiles of the printed table at
justus.anglican.org (`resources/bcp/1928/BCP1945.pdf`). Where the transcription slips, the print is followed:

- Easter 1 Monday, EP 1: Isaiah 40:1-11 (not 10:1-11)
- Easter 2 Monday, EP: Psalms 47, 48 (not 48)
- Easter 5 Wednesday, EP: Psalms 93, 99 (not 99)
- Sunday after Ascension, MP 1: Isaiah 33:5-6, 17, 20-22 (not 33:5, 17, 20-22); Monday, EP 1: Isaiah 66:1-2,
  10-13 (not 46:1-10, 13)
- Lent 5 Saturday, MP: Psalm 147 (not 146)
- Trinity 1 Saturday, MP: Psalm 44 (not 73)
- Trinity 4 Sunday, EP, second set: Proverbs 27:1-6, 10-12 (not 27:1, 10-12)
- Trinity 18 Saturday, EP: Psalms 93, 98 (not 98)
- Trinity 22 Friday, MP 1: II Kings 23:1-4, 11-14, 21-23 (not 11, 14)
- Autumn Ember Saturday, EP: Psalms 99, 100 (not 100)

The footnotes of the holy days, and "On January 13, read Isa. 60:10" at the First Sunday after the Epiphany,
are followed (`when`).

## 1928 Table of Lessons

The original printing, whose pages are at justus.anglican.org (`resources/bcp/1928/BCP1929.pdf`) and
archive.org (`bookofcommonpray00prot_25`), has one evident misprint:

- Quinquagesima Monday, Evening Prayer: Matt. 35:14-30 → Matt. 25:14-30: Matthew has 28 chapters

The table was first taken from the typeset transcription at justus.anglican.org
(`resources/bcp/1928/Lectionary_1928.pdf`), which misreads the book's old-style figures in many places. The
printing is followed in these, where MP 1 is the first lesson at Morning Prayer, and so on:

- Advent 2: Monday, EP 2: Revelation 9:13-21 (not Revelation 6:13-17); Tuesday, EP 1: I Kings 15:25-34 (not I
  Kings 15:21-34); Thursday, EP 1: I Kings 16:15-33 (not I Kings 16:11-33); Friday, EP 2: Revelation 12:7-17
  (not Revelation 12); Saturday, EP 1: I Kings 18:1-20 (not I Kings 18:1-15)
- Christmas: Dec 27, MP 2: John 13:20-35 (not Luke 13:10-35)
- Christmas 2: Sunday, EP 2: Luke 2:15-32 (not Luke 2:13-32)
- Christmas: Jan 4, EP 1: Jeremiah 30:15-22 (not Jeremiah 30:13-22); Jan 5, EP 1: Numbers 24:15-24 (not
  Numbers 24:13-24)
- Epiphany: Saturday, MP 1: Isaiah 66:1-2, 10-14, 18-23 (not Isaiah 66:1-2, 10-14)
- Epiphany 1: Sunday, EP 2: Matthew 18:1-5, 10-14 (not Matthew 18:1-3, 10-14)
- Epiphany 2: Wednesday, MP 2: Romans 5:1-11 (not Romans 5:1-12)
- Epiphany 5: Saturday, EP 1: II Kings 15:8-15 (not II Kings 15:8-13)
- Septuagesima: Saturday, MP 1: Genesis 41:15-37 (not Genesis 41:13-37); Saturday, EP 2: Matthew 13:24-52
  (not Matthew 13:4-52)
- Quinquagesima: Monday, EP 2: Matthew 25:14-30 (not Matthew 23:14-30)
- Lent 1: Sunday, MP 2: Luke 18:10-14 (not Luke 11:10-14); Tuesday, EP 2: Luke 5:17-39 (not Luke 3:17-38)
- Lent 3: Thursday, MP 2: I Corinthians 15:20-34 (not I Corinthians 15:20-36)
- Lent 5: Saturday, MP 1: Wisdom 10:15-11:4 (not Wisdom 10:18-11:4)
- Easter: Saturday, MP 1: Exodus 19:16-20:24 (not Exodus 19:18-20:24)
- Easter 1: Friday, EP 2: John 6:25-58 (not John 6:21-58); Saturday, EP 2: Mark 12:18-27 (not Mark 13:18-27)
- Easter 2: Wednesday, MP 2: Colossians 2:6-3:3 (not Colossians 2:4-3:3); Wednesday, EP 2: Acts 13:14-39 (not
  Acts 13:16-39); Thursday, EP 2: Acts 17:22-31 (not Acts 17:22-33); Friday, EP 1: Isaiah 49:14-23 (not
  Isaiah 49:16-23)
- Easter 3: Monday, MP 2: Ephesians 1:1-2:3 (not Ephesians 1); Tuesday, MP 1: Numbers 13:1-3, 17-25 (not
  Numbers 13:1-3, 17-33); Thursday, MP 1: Numbers 14:11-25 (not Numbers 14:11-35)
- Easter 4: Thursday, EP 1: Isaiah 58 (not Isaiah 38); Thursday, EP 2: Romans 8:1-17 (not Romans 1:1-17)
- Easter 5: Friday, MP 1: Numbers 22:1-35 (not Numbers 22:1-23)
- Ascension: Wednesday, EP 2: John 15:1-16 (not John 13:1-16); Thursday, MP 1: Numbers 32:1-33 (not Numbers
  32:1-23); Thursday, MP 2: Hebrews 10:35-11:22 (not Hebrews 10:33-11:22); Friday, EP 1: Isaiah 65:17-25 (not
  Isaiah 63:17-19)
- Whitsunday: Sunday, EP 2: Acts 2:14-24, 36-39 (not Acts 2:16-24, 36-39); Tuesday, EP 1: Ezekiel 47:1-12
  (not Ezekiel 47:8-12); Wednesday, EP 1: Isaiah 52:1-10 (not Isaiah 32:1-19); Wednesday, EP 2: Acts 4:5-31
  (not Acts 4:3-31)
- Trinity: Sunday, EP 2: Revelation 19:5-16 (not Revelation 19:3-16); Tuesday, EP 2: Acts 7:54-8:12 (not Acts
  7:34-8:12)
- Trinity 1: Wednesday, EP 2: Acts 12:25-13:12 (not Acts 12:23-13:12); Saturday, MP 2: Matthew 8:14-27 (not
  Matthew 8:16-27); Saturday, EP 2: Acts 15:1-35 (not Acts 13:1-28)
- Trinity 4: Monday, EP 1: Ezra 7:1, 6-28 (not Ezra 7); Tuesday, MP 1: Judges 6:25-40 (not Judges 6:28-40)
- Trinity 5: Sunday, MP 1: Genesis 41:1-49, 54-57 (not Genesis 41:1-49, 34-57); Sunday, MP 2: Matthew
  25:14-30 (not Matthew 28:16-20)
- Trinity 8: Sunday, MP 2: Matthew 7:1-12 (not Matthew 7:8-12); Friday, MP 1: I Samuel 6:1-7:2 (not I Samuel
  6:1-7:3)
- Trinity 9: Saturday, MP 1: I Samuel 14:1-23, 46-48 (not I Samuel 14:1-23, 40-48)
- Trinity 11: Thursday, MP 2: Luke 7:16-35 (not Luke 7:10-35)
- Trinity 12: Wednesday, MP 1: I Samuel 25:23-33, 35-42 (not I Samuel 25:25-33, 35-42)
- Trinity 14: Sunday, MP 1: II Samuel 23:8-17 (not II Samuel 23:5-17); Sunday, EP 1: I Kings 22:10-18, 29-37
  (not II Kings 22:10-20)
- Trinity 15: Friday, MP 1: II Samuel 12:1-23 (not II Samuel 12:1-25)
- Trinity 16: Sunday, MP 1: Daniel 5:1-9, 13-30 (not Daniel 5:1-9, 13-20)
- Trinity 17: Thursday, MP 2: Luke 20:1-19 (not Luke 23:1-19); Saturday, MP 1: II Samuel 19:16-30 (not II
  Samuel 19:10-30)
- Trinity 19: Thursday, MP 1: I Kings 1:22-37 (not I Kings 1:25-37); Friday, MP 2: Luke 24:13-35 (not Luke
  24:13-25)
- Trinity 23: Friday, MP 1: Proverbs 3:13-26 (not Proverbs 3:15-26)
- Trinity 25: Thursday, MP 1: Proverbs 24:13-22 (not Proverbs 24:15-22)
- Before Advent 1: Sunday, EP 1: Micah 6:1-8 (not Micah 6:5-8)

and on the holy days:

- Saint Thomas, EP 1: Habakkuk 1:1-2:4 (not Hebrews 1:1-2:4)
- Saint Matthias, Eve 1: I Kings 2:26-35 (not 2:26-31)
- Saint Mark, EP 1: Ezekiel 1:1-14 (not 1:2-14)
- Saint Philip and Saint James, MP 2: John 1:43-51 (not 1:45-51)
- Saint James, MP 1: Jeremiah 26:1-15 (not 26:1-11)
- Saint Simon and Saint Jude, MP 1: Isaiah 28:9-16 (not 21:9-16)

Its Proper Psalms are the first-listed (morning; evening) of the "Proper Psalms for Seasons and Days";
the "Also" psalms and those without a morning and evening (Advent, Holy Week, Rogation, Ember and
Saints' Days) are not used. Those of Thanksgiving Day are printed as one list: 65, 67, 103 and 104 are read in
the morning, 107:1-9, 126, 144 and 145 in the evening, and 147, 148 and 150 are left out. The optional lessons
for the Ember Days are not in the table. The 25th and 26th Sundays after Trinity read the Sunday lessons
omitted after the Epiphany, the last of them in order ("Use Lessons omitted from the Sundays after Epiphany").
