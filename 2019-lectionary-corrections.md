# Corrections to the 2019 lectionary: a checklist

Below are 31 places where dailyoffice2019.com differs from the 2019 Prayer Book, with what you need to check each one yourself. They are corrected on two branches of this fork. **None of the corrections is on the live site yet**, and the test site can't show them, because it reads the live site's data.

| Numbers | What | Branch |
|---|---|---|
| 1-21 | The stored tables of lessons and psalms | [`feature/lectionary-2019-corrections`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/lectionary-2019-corrections) |
| 22-23 | Lessons at the end of the church year | the same branch |
| 24-31 | ESV lessons that stop early | [`esv-last-verses`](https://github.com/jfhutson/dailyoffice2019/compare/master...esv-last-verses), also part of `feature/lectionary-1979` |

## How to check a row

1. **Live** opens the live site on a day that shows the error, at the right service.
2. **Page** opens the ACNA's PDF of the fifth printing (May 2022) at the page named. The numbers are the ones printed on the pages, and the third printing (November 2019) has the same ones.
3. The **Book** column quotes that page. "End" means the last verse of the chapter, and † marks the short form of a long lesson. With the branch, the site shows what this column says.
4. In the book, a small "v" after a psalm means that its verses are numbered as in the book's own psalter (the key is at the foot of p. [718](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=728)).

Some links also choose the 60-day psalms or the ESV for you, and your browser keeps that choice. Open them in a private window if you want your own settings left alone. The **Live site** column is what the site showed on December 24, 2026.

## Daily Office lessons

| No. | Day | Lesson | Live site | Book | Live | Page |
|---|---|---|---|---|---|---|
| 1 | March 19, St. Joseph | Evening, second | Matthew 1:18-24, without verse 25 | Matt 1:18-end | [Mar 19, 2027](https://www.dailyoffice2019.com/readings/evening_prayer/2027/3/19) | [743](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=753) |
| 2 | April 2 | Morning, first, abbreviated | Exodus 40:1, 16-38, without verse 2. Choose "Suggested shortening" above the reading to see it | Exod 40 †1-2,16-38 | [Apr 2, 2027](https://www.dailyoffice2019.com/readings/morning_prayer/2027/4/2) | [746](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=756) |
| 3 | September 19 | Morning, first, abbreviated | Only the whole chapter, with no "Suggested shortening" to choose | 1 Kings 10 †1-13,23-29 | [Sep 19, 2027](https://www.dailyoffice2019.com/readings/morning_prayer/2027/9/19) | [756](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=766) |
| 4 | October 31 | Morning, 60-day psalms | Psalms 1 and 2 | 2 | [Oct 31, 2027](https://www.dailyoffice2019.com/readings/morning_prayer/2027/10/31?cycle=60) | [758](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=768) |
| 5 | December 25 | Morning, first | Isaiah 9:1-8, one verse too many | Isa 9:1-7 | [Dec 25, 2026](https://www.dailyoffice2019.com/readings/morning_prayer/2026/12/25) | [762](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=772) |
| 6 | December 26, St. Stephen | Morning, first | Acts 6:8-7:6 only, so Stephen's speech breaks off and his death is missing | Acts 6:8-7:6,17-41,44-60 | [Dec 26, 2026](https://www.dailyoffice2019.com/readings/morning_prayer/2026/12/26) | [762](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=772) |

## The 60-day psalter

Each portion comes round six times a year, so these seven rows are 42 entries in the table. The numbers on the site fit the psalter of the 1979 Prayer Book: each portion ends at the last verse that its psalm has there. The 2019 book counts the verses differently.

| No. | Psalm | Live site | Book | What it changes | Days | Live | Pages |
|---|---|---|---|---|---|---|---|
| 7 | Psalm 18, evening | 18:21-50 | 18:21-52 | The last two verses are never read | Jan 7, Mar 8, May 8, Jul 7, Sep 6, Nov 6 | [Jan 7, 2027](https://www.dailyoffice2019.com/readings/evening_prayer/2027/1/7?cycle=60) | [739](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=749), [743](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=753), [749](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=759), [753](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=763), [757](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=767), [761](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=771) |
| 8 | Psalm 37, morning | 37:1-18 | 37:1-17 | Verse 18 belongs to the evening | Jan 15, Mar 16, May 16, Jul 15, Sep 14, Nov 14 | [Jan 15, 2027](https://www.dailyoffice2019.com/readings/morning_prayer/2027/1/15?cycle=60) | [738](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=748), [742](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=752), [748](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=758), [752](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=762), [756](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=766), [760](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=770) |
| 9 | Psalm 37, evening | 37:19-42 | 37:18-41 | The same verse; there is no verse 42 | Jan 15, Mar 16, May 16, Jul 15, Sep 14, Nov 14 | [Jan 15, 2027](https://www.dailyoffice2019.com/readings/evening_prayer/2027/1/15?cycle=60) | [739](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=749), [743](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=753), [749](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=759), [753](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=763), [757](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=767), [761](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=771) |
| 10 | Psalm 69, evening | 69:19-38 | 69:19-37 | Only the heading is wrong; there is no verse 38 | Jan 26, Mar 28, May 27, Jul 26, Sep 25, Nov 25 | [Jan 26, 2027](https://www.dailyoffice2019.com/readings/evening_prayer/2027/1/26?cycle=60) | [739](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=749), [743](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=753), [749](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=759), [753](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=763), [757](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=767), [761](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=771) |
| 11 | Psalm 89, evening | 89:19-52 | 89:19-51 | Only the heading; no verse 52 | Feb 5, Apr 7, Jun 6, Aug 5, Oct 5, Dec 5 | [Feb 5, 2027](https://www.dailyoffice2019.com/readings/evening_prayer/2027/2/5?cycle=60) | [741](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=751), [747](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=757), [751](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=761), [755](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=765), [759](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=769), [763](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=773) |
| 12 | Psalm 105, evening | 105:23-45 | 105:23-44 | Only the heading; no verse 45 | Feb 11, Apr 13, Jun 12, Aug 12, Oct 11, Dec 11 | [Feb 11, 2027](https://www.dailyoffice2019.com/readings/evening_prayer/2027/2/11?cycle=60) | [741](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=751), [747](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=757), [751](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=761), [755](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=765), [759](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=769), [763](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=773) |
| 13 | Psalm 106, evening | 106:19-48 | 106:19-46 | Only the heading; no verse 47 or 48 | Feb 12, Apr 14, Jun 13, Aug 13, Oct 12, Dec 12 | [Feb 12, 2027](https://www.dailyoffice2019.com/readings/evening_prayer/2027/2/12?cycle=60) | [741](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=751), [747](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=757), [751](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=761), [755](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=765), [759](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=769), [763](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=773) |

To see where a psalm ends, open it on the live site: [18](https://www.dailyoffice2019.com/psalm/18/), [37](https://www.dailyoffice2019.com/psalm/37/), [69](https://www.dailyoffice2019.com/psalm/69/), [89](https://www.dailyoffice2019.com/psalm/89/), [105](https://www.dailyoffice2019.com/psalm/105/), [106](https://www.dailyoffice2019.com/psalm/106/).

## Sundays and holy days

| No. | Day | Live site | Book | Live | Page |
|---|---|---|---|---|---|
| 14 | Conversion of Paul, January 25 | No lessons for the feast. They come up on June 29 instead, added to those of St. Peter and St. Paul | Acts 26:9-21; Ps 67; Gal 1:11-24; Matt 10:16-25 | [Jan 25, 2027](https://www.dailyoffice2019.com/readings/holy_eucharist/2027/1/25), [Jun 29, 2027](https://www.dailyoffice2019.com/readings/holy_eucharist/2027/6/29) | [730](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=740), [731](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=741) |
| 15 | Nativity of John the Baptist, June 24 | No lessons for the feast | Isa 40:1-11; Ps 85:7-13; Acts 13:14b-26; Luke 1:57-80 | [Jun 24, 2027](https://www.dailyoffice2019.com/readings/holy_eucharist/2027/6/24) | [731](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=741) |
| 16 | Seventh Sunday of Epiphany | Two sets of lessons: its own, then those of the Eighth Sunday | In Year A, Lev 19:1-2,9-18; Ps 71 or 71:11-23; 1 Cor 3:10-23; Matt 5:38-48. The second set stands under the Eighth Sunday, on the next page | [Feb 21, 2038](https://www.dailyoffice2019.com/readings/holy_eucharist/2038/2/21) (the next one) | [719](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=729), [720](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=730) |
| 17 | Fourth Sunday of Easter, Year A | Acts 6:1-9, 7:2, so Stephen is accused and nothing follows | Acts 6:1-9, 7:2a,51-60 | [Apr 26, 2026](https://www.dailyoffice2019.com/readings/holy_eucharist/2026/4/26), [Apr 22, 2029](https://www.dailyoffice2019.com/readings/holy_eucharist/2029/4/22) | [724](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=734) |
| 18 | The four Ember Saturdays, first set | Begins with Psalm 99; the first lesson is missing | Num 11:16-17, 24-29, then Ps 99 | [Feb 20, 2027](https://www.dailyoffice2019.com/readings/holy_eucharist/1/2027/2/20), [May 22, 2027](https://www.dailyoffice2019.com/readings/holy_eucharist/1/2027/5/22), [Sep 18, 2027](https://www.dailyoffice2019.com/readings/holy_eucharist/1/2027/9/18), [Dec 18, 2027](https://www.dailyoffice2019.com/readings/holy_eucharist/1/2027/12/18) | [732](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=742) |

On number 15: the four lessons are filed under the Beheading of John the Baptist, August 29. The site can't show you that, because on that day it reads the general lessons for any commemoration. It can be seen in [the command that fills the table](https://github.com/jfhutson/dailyoffice2019/blob/3eb4e6187/site/churchcal/management/commands/import_mass_readings.py#L120) and in a copy of the database from January 2024.

## Three psalms that later printings changed

Here the printings differ from each other, and a book from 2019 may agree with the live site. The branch follows the fifth printing.

| No. | Where | Live site and [third printing](https://bcp2019.anglicanchurch.net/wp-content/uploads/2019/08/BCP2019.pdf), November 2019 | [Word file](https://bcp2019.anglicanchurch.net/wp-content/uploads/2021/12/58-Sunday-Holy-Day-Lectionary-12.15.2021.docx), December 2021 | Fifth printing, May 2022 | Live | Page |
|---|---|---|---|---|---|---|
| 19 | Palm Sunday, the longer psalm | 22:1-21 | 22:1-22 | 22:1-22 | [Mar 21, 2027](https://www.dailyoffice2019.com/readings/holy_eucharist/1/2027/3/21) | [721](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=731) |
| 20 | Sixth Sunday of Easter, Year B, the shorter psalm (choose "Suggested shortening" above it) | 33:1-8, 18-22 | 33:1-8, 18-22 | 33:1-8, 17-21 | [May 2, 2027](https://www.dailyoffice2019.com/readings/holy_eucharist/2027/5/2) | [724](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=734) |
| 21 | Common of a Pastor | 71:17-24 | 71:16-23 | 71:16-23 | [Jan 19, 2027](https://www.dailyoffice2019.com/readings/holy_eucharist/2027/1/19) (Wulfstan) | [732](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=742) |

By the book's own key, the earlier numbers of 20 and 21 are a mistake. They have the small "v", but [Psalm 33](https://www.dailyoffice2019.com/psalm/33/) ends at verse 21 there and [Psalm 71](https://www.dailyoffice2019.com/psalm/71/) at verse 23. Number 19 is a real change: the fifth printing goes on to verse 22, "I will declare your Name".

## The end of the church year

| No. | Day | Live site | Book | Live | Page |
|---|---|---|---|---|---|
| 22 | Christ the King, and its eve | No lessons for the Sunday or its eve. In 2026 the page shows only Cecilia's, and in 2027 it has no Eucharist | Proper 29. In 2026 (Year A): Ezek 34:11-20; Ps 95; 1 Cor 15:20-28; Matt 25:31-46. In 2027 (Year B): Dan 7:9-14; Ps 93; Rev 1:1-8; John 18:33-37 | [Nov 22, 2026](https://www.dailyoffice2019.com/readings/holy_eucharist/2026/11/22); the eve, [Nov 21, 2026](https://www.dailyoffice2019.com/readings/holy_eucharist/2026/11/21) | [729](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=739) |
| 23 | Eve of the First Sunday in Advent | The lessons of the year that is ending. In 2026: Isaiah 2:1-5; Psalm 122; Romans 13:8-14; Matthew 24:29-44 (Year A) | The lessons of the Sunday itself. In 2026 (Year B): Isa 64:1-9a; Ps 80 or 80:1-7; 1 Cor 1:1-9; Mark 13:24-37 | [Nov 28, 2026](https://www.dailyoffice2019.com/readings/holy_eucharist/2026/11/28); compare [the Sunday](https://www.dailyoffice2019.com/readings/holy_eucharist/2026/11/29) | [717](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=727) |

## Eight ESV lessons that stop early

The citations are right, but the site's ESV text ends before the chapter does. To see it, read the end of the lesson, then change the translation on the same page to NRSV, which has the missing verses. In 25 to 31 the heading says NRSV even while the ESV is chosen, but the text below it is the ESV.

| No. | Lesson | Days | The live site ends at | The ESV ends at | Live |
|---|---|---|---|---|---|
| 24 | 3 John | May 20, evening; October 19, morning | verse 14: "and we will talk face to face." | verse 15 | [May 20, 2027](https://www.dailyoffice2019.com/readings/evening_prayer/2027/5/20?translation=esv) |
| 25 | Judith 8 | November 14, morning | verse 35: "to take revenge upon our enemies." | verse 36 | [Nov 14, 2027](https://www.dailyoffice2019.com/readings/morning_prayer/2027/11/14?translation=esv) |
| 26 | Judith 15 | November 21, morning | verse 13: "and with songs on their lips." | verse 14 | [Nov 21, 2027](https://www.dailyoffice2019.com/readings/morning_prayer/2027/11/21?translation=esv) |
| 27 | Sirach 1 | November 23, morning | verse 29: "and pay attention in your speech." | verse 30 | [Nov 23, 2027](https://www.dailyoffice2019.com/readings/morning_prayer/2027/11/23?translation=esv) |
| 28 | Sirach 10 | November 29, morning | verse 30: "while a rich man is honored for his wealth." | verse 31 | [Nov 29, 2027](https://www.dailyoffice2019.com/readings/morning_prayer/2027/11/29?translation=esv) |
| 29 | Sirach 17 | December 2, morning | verse 27: "as do those who are alive and give thanks?" | verse 32 | [Dec 2, 2027](https://www.dailyoffice2019.com/readings/morning_prayer/2027/12/2?translation=esv) |
| 30 | Sirach 34 | December 5, morning | verse 26: "To take away a neighbor's living is to murder him;" | verse 31 | [Dec 5, 2027](https://www.dailyoffice2019.com/readings/morning_prayer/2027/12/5?translation=esv) |
| 31 | Wisdom 8 | December 24, morning | verse 20: "or rather, being good, I entered an undefiled body." | verse 21 | [Dec 24, 2027](https://www.dailyoffice2019.com/readings/morning_prayer/2027/12/24?translation=esv) |

## Differences left alone

The site also differs from the book here, but it reads nothing wrong, so the branches leave these as they are.

| Where | Book | Live site | Live | Page |
|---|---|---|---|---|
| Palm Sunday | A third choice of psalm, 31:10-18, which a later printing added | The first two choices, as in the third printing | [Mar 21, 2027](https://www.dailyoffice2019.com/readings/holy_eucharist/1/2027/3/21) | [721](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=731) |
| Tuesday of Holy Week | John 12:37-38,42-50 or Mark 11:15-19 | Both, with Mark first | [Mar 23, 2027](https://www.dailyoffice2019.com/readings/holy_eucharist/2027/3/23) | [721](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=731) |
| Proper 4, Year B | Ps 81:1-10(11-16) | The longer form is the whole psalm, which has 17 verses in this book | [May 30, 2027](https://www.dailyoffice2019.com/readings/holy_eucharist/2027/5/30) | [725](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=735) |
| Annunciation and Visitation | The Magnificat or Ecce Deus in place of the psalm | Listed as a reading of its own, after the psalm | [Mar 25, 2028](https://www.dailyoffice2019.com/readings/holy_eucharist/2028/3/25), [May 31, 2027](https://www.dailyoffice2019.com/readings/holy_eucharist/2027/5/31) | [730](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=740) |
| Half verses, such as Isa 64:1-9a | Half of the verse | The whole verse | [Nov 29, 2026](https://www.dailyoffice2019.com/readings/holy_eucharist/2026/11/29) | [717](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=727) |

## Other faults, not in these branches

- With the setting "Substitute Sunday/Holy Day (Eucharistic) Lectionary" on "Sundays & Holy Days", the Reading Length setting works backward: "Full" gives the short form and "Abbreviated" the long one. The branch `reading-length` has [the correction](https://github.com/jfhutson/dailyoffice2019/commit/dc875e74d).
- In Spanish the lessons at the Eucharist are blank ([May 2, 2027](https://www.dailyoffice2019.com/readings/holy_eucharist/2027/5/2?translation=nvi)), and in Chinese some are. Their texts are missing on the live site's server.
- The heading of a lesson from the Apocrypha says NRSV when the text is the ESV, because it links to Bible Gateway, which has no ESV Apocrypha.

## How these were found

Every entry of the site's tables was compared by script with the text of the printed pages, and each difference was then looked up in the fifth and the third printing.

- Morning and Evening Prayer: all 366 days with their short forms and 60-day psalms (pp. 738 to 763), the 30-day psalms (p. 735), and the lessons of Holy Week, Easter, Ascension and Pentecost (pp. 744 and 745).
- The Eucharist: every Sunday and the days of Holy Week and Easter Week (pp. 717 to 729), and the holy days, Ember Days and commons (pp. 730 to 733).
- The corrected site was then compared with the live site on 79 days. 245 services are the same. 81 differ, each of them because of a row above.

## Where each correction is in the code

| Numbers | Lines |
|---|---|
| 1 to 6 | [_lectionary_2019_0040.py, lines 20 to 27](https://github.com/jfhutson/dailyoffice2019/blob/a4520b587470dde25a8e90e582ef3bb109b68e8d/site/office/migrations/_lectionary_2019_0040.py#L20-L27) |
| 7 to 13 | [_lectionary_2019_0040.py, lines 32 to 40](https://github.com/jfhutson/dailyoffice2019/blob/a4520b587470dde25a8e90e582ef3bb109b68e8d/site/office/migrations/_lectionary_2019_0040.py#L32-L40) |
| 14 to 16 | [_lectionary_2019_0040.py, lines 53 to 71](https://github.com/jfhutson/dailyoffice2019/blob/a4520b587470dde25a8e90e582ef3bb109b68e8d/site/office/migrations/_lectionary_2019_0040.py#L53-L71) |
| 17, 19, 20, 21 | [_lectionary_2019_0040.py, lines 45 to 50](https://github.com/jfhutson/dailyoffice2019/blob/a4520b587470dde25a8e90e582ef3bb109b68e8d/site/office/migrations/_lectionary_2019_0040.py#L45-L50) |
| 18 | [_lectionary_2019_0040.py, lines 203 to 212](https://github.com/jfhutson/dailyoffice2019/blob/a4520b587470dde25a8e90e582ef3bb109b68e8d/site/office/migrations/_lectionary_2019_0040.py#L203-L212) |
| 22 | [calculations.py, lines 644 to 646](https://github.com/jfhutson/dailyoffice2019/blob/a4520b587470dde25a8e90e582ef3bb109b68e8d/site/churchcal/calculations.py#L644-L646) |
| 23 | [calculations.py, lines 101 to 109](https://github.com/jfhutson/dailyoffice2019/blob/a4520b587470dde25a8e90e582ef3bb109b68e8d/site/churchcal/calculations.py#L101-L109) |
| 24 to 31 | [esv_xml_adapter.py, lines 22 to 33](https://github.com/jfhutson/dailyoffice2019/blob/cc04ebc1be5f8ee21c5d070a6b0f4d34ffb72917/site/bible/esv_xml_adapter.py#L22-L33) |

For 1 to 13, 17 and 19 to 21, each line has the value on the live site and then the value in the book. The database change touches only entries that still have the wrong value.

## The books compared

- [The Book of Common Prayer 2019, fifth printing, May 2022](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf). This is the one the branches follow.
- [The third printing, November 2019](https://bcp2019.anglicanchurch.net/wp-content/uploads/2019/08/BCP2019.pdf).
- The ACNA's Word files of December 15, 2021: [the Sunday and holy day lectionary](https://bcp2019.anglicanchurch.net/wp-content/uploads/2021/12/58-Sunday-Holy-Day-Lectionary-12.15.2021.docx) and [the Daily Office lectionary](https://bcp2019.anglicanchurch.net/wp-content/uploads/2021/12/59-Daily-Office-Lectionary-12.15.2021.docx).
