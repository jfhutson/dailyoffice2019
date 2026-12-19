# Corrections to the older lectionary tables

The tables in `lectionary_rec2005.json`, `lectionary_1945.json` and `lectionary_1928.json` (read by
`office/historic_lectionaries.py`) follow the printed tables, with these changes. Where a printed citation
cannot be right (a verse or chapter that does not exist, a range that runs backwards, a book among the
lessons of another), it was corrected from the lessons of the days around it; the few marked *conjecture*
could not be settled that way and take the nearest natural passage.

Throughout: citations are written in this app's style; "v. 18" and, in the 1945 table, a lone "ch:v" read
to the end of the chapter; half verses are read whole; where alternatives are printed ("or"), the first is
read; where a day has more than one printed set (the 1945 and REC Sundays, the optional Ember Day lessons
of 1928), the first set is read. The Rest of Esther (KJV 10:4-16:24) and the Song of the Three Children
are given as "Additions to Esther" and "Prayer of Azariah", as elsewhere in this app.

## Reformed Episcopal Church, BCP 2005

- Joel 2:28-21 → Joel 2:28-32: misprint: the 21 and 32 of these two days are swapped
- Joel 3:1-3; 9-32 → Joel 3:1-3; 9-21: misprint: the 21 and 32 of these two days are swapped
- John 11:45-27 → John 11:45-57: misprint: the next day begins at John 12:1
- Rom. 3:21-14 → Rom. 3:21-31: misprint: the next day begins at Romans 4:1
- Acts 25:13-35 → Acts 25:13-27: misprint: the next lesson begins at Acts 26:1
- Judg. 2:6-24 → Judg. 2:6-23: misprint: Judges 2 ends at verse 23
- 2 Ki. 23:1-4, 11-14, 21-23 39-44 → 2 Ki. 23:1-4, 11-14, 21-23: the second lesson's last range wrapped into this cell
- Acts 27:1-20, 27-32, → Acts 27:1-20, 27-32, 39-44: its last range wrapped into the first lesson's cell

## 1945 lectionary (1928 BCP)

From the transcription at 1928commonprayer.org, compared line by line with the printed table
(justus.anglican.org PDF). Where they differ the page image was checked; the transcription is right
everywhere except:

- Fifth Sunday in Lent week, Saturday, Morning Prayer: Psalm 147 (the transcription has 146)
- Twenty-second Sunday after Trinity week, Friday, Morning Prayer: 2 Kings 23:1-4, 11-14, 21-23 (it has 11, 14)

For the Second Sunday in Advent, Evening Prayer, line 2, the justus.anglican.org copy has Isa. 26:1-11 and
the transcription Isa. 11:1-10; only line 1 is read here.

## 1928 Table of Lessons

The justus.anglican.org transcription has a text layer typed over the scans, with slips ("Lake" for
Luke, "l" for 1, periods for colons) that were corrected from its page images. Beyond those:

- I Esd. 15:v. 21 → I Kgs. 15:v. 21: book misprinted 'I Es..' among I Kings lessons
- I Kgs. 18:1-Is → I Kgs. 18:1-15: 'Is' read as 15
- Isa. 401-11 → Isa. 40:1-11: colon dropped
- Ecclus. 43:v. II → Ecclus. 43:v. 11: II for 11; previous day ends at 43:10
- I Kgs. 21:1-20:27-end → I Kgs. 21:1-20, 27-end: period for comma
- Rev: 20 → Rev. 20: colon for period
- I Kgs. 22:51-II → I Kgs. 22:51-II Kgs. 1:end: lesson runs into II Kings, printed over two lines
- Nahum I → Nahum 1: I for 1
- II Tim. I → II Tim. 1: I for 1
- Matt. 3:1-20 → Matt. 5:1-20: misprint: the next day begins at Matt. 5:21
- Matt 2:5.1-13 → Matt. 25:1-13: misprint '2.5.1'
- Luke 18:1-47 → Luke 18:1-17: misprint: the next day begins at Luke 18:18
- Num. 13:1-3:17-35 → Num. 13:1-3, 17-end: Numbers 13 ends at verse 33
- John 11:17-39a. 41-44 → John 11:17-39a, 41-44: period for comma
- Ezek. 371-14 → Ezek. 37:1-14: colon dropped
- Num. 22:36-22:26 → Num. 22:36-23:26: misprint: the next lesson begins at 23:27
- Joshua 25 → Joshua 23: Joshua has 24 chapters; 22 and 24 are read either side
- Mail. 13:v. 44 → Matt. 13:v. 44: misprint 'Mail.'
- Ezra7:1-6:end → Ezra 7: conjecture: printed 'Ezra 7:1.-6:end'
- Matt. 28:16-50 → Matt. 28:16-20: Matthew 28 ends at verse 20
- Gal. 15:v. 16 → Gal. 5:v. 16: misprint: the day before ends at Gal. 5:15
- II Cor. 6:23-9: end → II Cor. 8:23-9:end: misprint: the day before ends at 8:22
- II Kgs. 22:10-18,29- 37 → II Kgs. 22:10-20: conjecture: printed '22:10-18, 29-37'; chapter 22 has 20 verses
- Luke 15:v. 61 → Luke 15:v. 11: misprint: the day before ends at Luke 15:10
- I Chron. 23:1-6, 34-end → I Chron. 23:1-6, 24-end: conjecture: chapter 23 has 32 verses
- Wisdom 31-9 → Wisdom 3:1-9: colon dropped
- I Peter 1:1-28 → I Peter 1:1-21: misprint: the next day begins at 1:22
- Isa. 51-7 → Isa. 5:1-7: colon dropped
- Second Sunday after Easter week, Thursday: the text layer shifts the row; read as Num. 9:1-5, 15-end;
  Col. 3:4-4:1 / Isa. 49:1-13; Acts 17:22-33
- Sunday next before Advent week: the second "Tuesday" is Thursday
- Saint Michael and All Angels: "Con. 32:24-30" is Gen. 32:24-30; "Dan. 13" is read as Dan. 12 (*conjecture*;
  Michael, 12:1)
- Saints Simon and Jude: "Murk 6:1-13" is Mark 6:1-13

Its Proper Psalms are the first-listed (morning; evening) of the "Proper Psalms for Seasons and Days";
the "Also" psalms and those without a morning and evening (Advent, Holy Week, Rogation, Ember and
Saints' Days) are not used. The 25th and 26th Sundays after Trinity read the Sunday lessons omitted after
the Epiphany, the last of them in order ("Use Lessons omitted from the Sundays after Epiphany").
