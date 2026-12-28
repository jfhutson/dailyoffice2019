# How the calendar is made

This explains the rules behind the calendar of the 2019 Prayer Book on this site: what each rule is, where it comes
from, and which choices are the site's own. It describes the code on December 28, 2026, with the choice of feast from the
branches `feast-choice` and `holy-days-on-sunday`. Production does not have these yet: until then, it puts the Sunday
first and keeps the holy day on Monday (sections 3 to 5). The examples were checked against the production calendar on
that day, and those that depend on the choice of feast against the test site and a local database.

Each rule is marked with its authority:

- **Book**: *The Book of Common Prayer (2019)* requires it.
- **Option**: the book allows more than one practice, and the site chose one.
- **Site**: the book is silent. The choice rests on another source, or is the site's own.

The commit history does not say why most of the choices were made. Where another source agrees with a choice, this page
says so. That does not mean the source was the reason for it.

## Sources

- **BCP 2019**: [fifth printing, May 2022][bcp]. Page numbers are the printed ones; add 10 for the page of the PDF. The
  rules of the calendar are on pages 687 to 690, the tables on 691 to 715, and the collects with their rubrics on 598
  to 640.
- **ACNA 2019-2020**: the [ACNA dated calendar][acna] for the first year of the book, with a color for most days. It says
  that "the colour for any given Sunday may vary according to local custom". Canon Tom Carman of the Anglican Diocese of
  Canada compiles one each year. They are widely used, but they are not official rulings. **ACNA 2026-2027** is the
  [newest][acna2026].
- **BCP 1662**: the Church of England's book ([text][1662]).
- **BCP 1979**: The Episcopal Church's book, [pages 15 to 18][1979]. It has no authority for the 2019 calendar, but it
  states several rules that the 2019 book leaves out.

[bcp]: https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf#page=697
[acna]: https://vulcanhammer.org/wp-content/uploads/2022/04/8517e-acnaliturgicalcalendarforyeara-2019-2020.pdf
[acna2026]: https://static1.squarespace.com/static/5925e7646a49636041956a8d/t/6ace3fb7f78c4a6e23b4248e/1791901623678/ACNA+Liturgical+Calendar+2026-2027%2C+Year+B.pdf
[adots]: https://adots.org/the-lectionary-on-your-phone-or-computer/
[1662]: https://www.gutenberg.org/cache/epub/29622/pg29622-images.html
[1979]: https://www.bcponline.org/General/calendar.html

## In short

1. The year begins on the First Sunday in Advent. Easter fixes the movable days; Christmas and the saints have dates.
2. When days meet, the higher one is kept: principal feasts, Holy Week and Easter Week first, then Sundays, then the
   other holy days (but see 4), then everything optional.
3. A holy day that gives way moves to the next free day. It is not lost.
4. In Advent, Lent and Easter, a holy day never appears on a Sunday. In the rest of the year it is kept on its Sunday,
   unless the reader chooses to keep the Sunday, and the holy day on Monday.
5. A Sunday or a feast begins at Evening Prayer the day before.
6. A day without a feast takes its collect from the Sunday or feast before it.

## 1. Dates

| Rule | Authority | Source |
| --- | --- | --- |
| Easter is the first Sunday after the full moon on or after March 21 (`easter` in `utils.py`) | Book | p. 687; the code agrees with the table on p. 713 |
| Advent begins on the fourth Sunday before Christmas Day (`advent`) | Book | table, pp. 714-715. The same day as 1662's "nearest Sunday to the Feast of St Andrew" |
| Ascension Day is 39 days after Easter, Pentecost 49, Trinity Sunday 56 | Book | pp. 614, 714-715 |
| The First Sunday of Epiphany is the first after January 6, even when January 6 is a Sunday | Book | p. 601 |
| When Christmas Day is a Sunday, the next Sunday is the Second Sunday of Christmas | Book | p. 600 |
| Memorial Day is the last Monday of May | Book | p. 690, "the Monday closest to May 28" |
| Ember Days are the Wednesday, Friday and Saturday after December 13, the First Sunday in Lent, Pentecost and September 14 | Book | p. 689 |
| Rogation Days are the three days before Ascension Day | Book | p. 689 |

When December 13 or September 14 is itself a Wednesday, the Ember Days are in the week after, because the book says
"after".

## 2. Seasons

| Season | Begins | Authority |
| --- | --- | --- |
| Advent | First Sunday in Advent | Book, p. 687 |
| Christmastide | Christmas Day; ends on January 5, after twelve days | Book, p. 687 |
| Epiphanytide | January 6; ends on the day before Ash Wednesday | Book, p. 687 |
| Lent | Ash Wednesday | Book, p. 689 |
| Holy Week | Palm Sunday | Site: the book has separate texts for Holy Week (pp. 28 and 146), but does not call it a season |
| Eastertide | Easter Day | Book, p. 687 |
| Season after Pentecost | the day after Pentecost | Book, p. 614 (but see "Known differences", number 1) |

**The names of Sundays.** The book lets the Sundays after Trinity Sunday be called "after Pentecost" or "after Trinity"
(p. 614). The site gives both names. The last three Sundays before Lent "may be observed as Septuagesima, Sexagesima,
and Quinquagesima" (p. 689). The site adds these to the ordinary names, so neither practice is imposed (Option).

**World Mission Sunday.** The book prints it as the Second to Last Sunday of Epiphany, and lets it replace any Sunday
of Epiphany except the first and the last (p. 604). The site keeps it only on its printed Sunday (Option).

## 3. Which day comes first

Every day has a rank, stored in the database. The lowest number wins.

| Rank | Days | Authority |
| --- | --- | --- |
| 1 | Principal feasts: Easter, Ascension, Pentecost, Trinity, Christmas, Epiphany, All Saints' | Book, p. 688: they "take precedence over any other day or observance" |
| 1 | Ash Wednesday, and the weekdays of Holy Week and Easter Week | Book, p. 689: no holy day "can replace the fixed propers" of these days |
| 2 | Sundays | Option, see section 4 |
| 3 | The other holy days (red-letter days) | Book, p. 688 |
| 4 | The second of two holy days that meet, offered as a choice; All Saints' Sunday | Site: a label, so that both can be offered |
| 5 | Ember, Rogation and national days | Site: the book gives no order |
| 6, 7 | Weekdays (ferias): Advent and Lent, then the others | Site |
| 8 | Commemorations, Anglican and Ecumenical | Book, pp. 690 and 691-712: these are optional |

Ranks 1 to 3 are required, and only one of them is kept as the day's chief observance. The others are optional and
never displace a required day, unless the reader chooses it: on a holy day with a commemoration, either may be kept.

Commemorations "may be transferred or observed as local needs dictate" (p. 690). One that falls on a feast or a holy day
is moved to the next free weekday (Option). It is not moved in Advent and Lent, or where it would have to wait until
after Holy Week or Easter Week.

An ordinary weekday ranks above a commemoration. The book does not say so directly, but it advises limiting
commemorations, "especially in Advent or Lent", and says that they do not usually displace the psalms and lessons of
the Offices (p. 690).

## 4. Holy days on a Sunday

The book's rule is one sentence (p. 689):

> Any of these feasts that fall on a Sunday, other than in Advent, Lent, and Easter, may be observed on that Sunday or
> transferred to the nearest following weekday.

**In Advent, Lent, Holy Week and Eastertide (Book).** The Sunday is kept and the holy day moves to the next free day.
In 2025 Andrew (November 30) fell on the First Sunday in Advent and was kept on Monday, December 1.

**In the rest of the year (Option).** The book allows either day. The site puts the holy day first, and offers the
Sunday as the other choice. In 2027 James (July 25) is kept on that Sunday, unless the reader chooses the Tenth Sunday
after Pentecost. Monday offers the holy day again. A reader who chooses it on either page keeps the Sunday on Sunday and
the holy day on Monday. A reader or a parish can follow either practice.

The book prefers neither day, and the ACNA calendars are divided on which comes first:

- **The Sunday first:** ACNA 2026-2027 offers John (December 27), James (July 25) and Mary (August 15) on their Sundays,
  but as "Option 2", in the color it uses for "an optional Sunday observance". The Sunday is "Option 1". In the eight
  editions from 2018 to 2027 that could be checked (all but 2020-2021), the Sunday comes first on 17 days of this kind,
  including all 13 since December 2024.
- **The holy day first:** the same editions put the holy day first on 6 days: Michael in 2019 and 2024, the Presentation
  and Luke in 2020, and the Holy Name and the Transfiguration in 2023. For the two in 2020, the Sunday is "optional".
- **Both:** the [online calendar][adots] of the Anglican Diocese of the South lists the two together. For December 27,
  2020 it says that John's feast "may be observed on this Sunday, or it may be transferred to the next day". It leaves
  the Holy Innocents on December 28, as ACNA 2026-2027 and the site do.

So the site's order is a permitted choice, not a rule. Putting the Sunday first would be as faithful to the book.

**The feasts of our Lord have no rule of their own.** The Holy Name, the Presentation and the Transfiguration outrank a
Sunday in the 1979 book (p. 16). The 2019 book makes no such exception, so the site treats them like the other holy
days: they too are kept on their Sunday by default.

**All Saints' Day** is a principal feast, so it is kept even on a Sunday, as in 2026. When November 1 is a weekday,
the site keeps the ordinary Sunday after it, and offers "All Saints' Sunday" as the other choice (Option), since the
feast "may also be observed" then (p. 688). Nothing moves, because All Saints' Day has been kept on November 1. The ACNA
calendars for 2023-2024 and 2024-2025 have the same order.

## 5. Moving a holy day

`process_transfers` goes through the year in order. When two required days meet, the higher stays and the other is
passed to the next day, where the same test is made again. Three results follow.

**Holy Week and Easter Week.** A holy day moves until it is past all these days and the Second Sunday of Easter. In
2024 the Annunciation (March 25) fell on Monday of Holy Week and was kept on Monday, April 8. The 2019 book says only
that these weeks cannot be replaced (p. 689). The 1979 book gives the same result explicitly: such feasts move "to the
week following the Second Sunday of Easter, in the order of their occurrence" (p. 17).

**A moved day takes the day it moves to (Site).** In 2026 John's day fell on Sunday, December 27. By default it is kept
then, and nothing moves: the Holy Innocents stay on Monday, December 28. When a reader moves John's day to Monday, the
Holy Innocents move to Tuesday. This keeps the feasts in order, and follows "the nearest following weekday" literally.
The other reading would leave the Innocents on December 28 and move John's day to the 29th. A reader who has chosen the
Sunday on Sunday's page can have that too, by choosing the Innocents on Monday.

**Principal feasts displace holy days too.** In 2026 the Visitation (May 31) fell on Trinity Sunday and was kept on
June 1. The ACNA calendar did the same in 2020, when it fell on Pentecost.

## 6. Eves

**Sundays (Book).** "The celebration of any Sunday begins at sundown on the Saturday that precedes it", so Evening
Prayer on Saturday uses Sunday's collect (p. 687). The book excepts Saturdays that are holy days. On those the site
puts the holy day first and adds the eve of Sunday after it.

**Feasts and holy days (Site).** The site gives an eve to every principal feast and holy day as well. The 2019 book
does not say this. BCP 1662 orders the collect of "any Holy-day that hath a Vigil or Eve" to be said "at the Evening
Service next before", and lists those with vigils. Stephen, John and the Holy Innocents are not among them, so the site
goes further than 1662 by including them. When the day before is itself a Sunday, a feast or a holy day, the eve is
listed after it. That includes a holy day moved from a Sunday in Advent, Lent or Easter to Monday, such as Andrew in
2025. One that a reader moves to Monday has no eve of its own, because Sunday already offers it.

Ash Wednesday and the weekdays of Holy Week and Easter Week have no eves. The evenings of Holy Saturday and of Saturday
in Easter Week belong to the Sunday that follows.

## 7. Collects

| Day | Collect | Authority |
| --- | --- | --- |
| A Sunday or a holy day | Its own | Book, pp. 598-633 |
| A Sunday after Trinity | The numbered proper for its date, such as Proper 12 for July 24 to 30 | Book, pp. 614-623 |
| A weekday | That of the Sunday or principal feast before it | Book for the days below; otherwise Site, following custom |
| Weekdays after Christmas Day, until the First Sunday of Christmas | Christmas Day | Book, p. 600 |
| Weekdays after the Epiphany, until Sunday | The Epiphany | Book, p. 601 |
| Weekdays after Ash Wednesday, until Sunday | Ash Wednesday | Book, p. 605 |
| Friday and Saturday after Ascension Day | Ascension Day | Book, p. 613 |
| Weekdays after Pentecost and Trinity Sunday | The numbered proper of the week, not that of the feast | Book, p. 614 |
| A commemoration | The common of its kind (martyr, pastor and so on), with the name filled in | Book, pp. 637-640 and 690 |

## 8. Lessons

- **Holy Eucharist.** Year A begins in Advent of the years divisible by three, such as 2019, then B and C (Book, p.
  716).
- **Daily Office.** The lessons follow the civil date, not the church year. Holy days with proper lessons replace them
  (Book, p. 736).
- **Two-year cycle.** By choice, only the lessons of Morning Prayer are read in odd years, and those of Evening Prayer
  in even years. This goes by the civil year, so it changes on January 1 (Book, p. 737).

## 9. Fasting

| Day | Shown as | Authority |
| --- | --- | --- |
| Ash Wednesday and Good Friday | Fast (total abstinence) | Book, p. 689 |
| Weekdays of Lent and Holy Week | Fast (partial abstinence) | Book, p. 689, which says "encouraged as days of fasting" |
| Fridays outside the twelve days of Christmas and the fifty of Easter | Fast (partial abstinence) | Book, p. 689 |
| Ember and Rogation Days, the latter even though they fall in Eastertide | Fast (partial abstinence) | Option: they "may also be kept in this way" (p. 689) |
| Sundays | No fast | Book: it names only weekdays and Fridays |
| Principal feasts, such as All Saints' Day on a Friday | No fast | Site |

"Partial abstinence" is the site's term; the book does not use it. Other holy days do not cancel a fast, so the
Annunciation in Lent and the Visitation on a Friday are shown as fasts. The 1979 book differs: it excepts the
Annunciation, and feasts of our Lord on Fridays (p. 17). The setting for a long confession on fast days uses the same
rules.

## 10. Colors

**The 2019 book appoints no colors.** Every color here is a choice (Site). The site mostly agrees with the ACNA's
2019-2020 calendar, and differs from it on these days:

| Day | Site (first color shown) | ACNA 2019-2020 |
| --- | --- | --- |
| Sundays in Advent | Purple; blue is offered only on weekdays | Purple or blue |
| Advent 3 | Rose | Purple, blue or rose |
| Lent 4 | Rose | Purple or rose |
| The Holy Innocents | Purple, or red | Red |
| Second and Third Sundays of Epiphany | Green | White or green |
| Septuagesima and Sexagesima | Green, or purple | Green |
| Last Sunday of Epiphany | White, green or purple | Green |
| Lent 5 (Passion Sunday) | Purple | Purple or red |
| Palm Sunday to Wednesday in Holy Week | Purple, or red | Red |
| Maundy Thursday | Purple, white or red | Red by day, white in the evening |
| Good Friday | Black, purple or red | No hangings |
| Holy Saturday, by day | Purple, or red | No hangings |
| Trinity Sunday | White | Green |
| Memorial Day and Remembrance Day | Black | Red |

A day takes the color of its chief observance. The "Lenten array" named for weekdays in Lent is unbleached cloth.

## 11. Commemorations and other additions

The list of commemorations follows pages 691 to 712, with the differences listed below. All commemorations of a day are
shown (for those on a holy day, see section 3), even in Holy Week, since the book leaves the choice among them to local
use (p. 690).

The O Antiphons are added to the names of December 16 to 23, as in the book (p. 712). This is the English series, which
begins a day earlier than the Roman one and has an eighth antiphon, *O Virgo Virginum*.

## Known differences from the book

Found while writing this page, and not corrected here:

1. **The Day of Pentecost** is labeled "Season After Pentecost", but "the Easter Season includes and ends with the Day
   of Pentecost" (p. 614). It also misses its opening sentence (p. 28) and its antiphon (p. 30). The code looks for a
   day named "The Day of Pentecost", and the database has "The Day of Pentecost: Whitsunday".
2. **All Saints' Day** misses its antiphon (p. 30), because the code spells the name with a curly apostrophe and the
   database with a straight one.
3. **Nine commemorations** differ from the printed list:
   - Not on the site: Lesslie Newbigin (January 29), William "Billy" Graham (February 21), Bonaventure (July 14), Mary
     Sumner (August 9), George Bell (October 3) and Cecil Frances Alexander (October 12).
   - Not in the book: Adoniram Judson (April 12) and Elizabeth Fry (October 12).
   - On another day: Herman is on August 9, and in the book on November 15.
4. **Boniface** (June 5) is marked Ecumenical, and is in the book's Anglican column.
5. **O Oriens** is translated "O Daypsring", for "O Dayspring".
6. **Canada's option** to keep All Saints' on the Sunday before, when Remembrance Day is observed on the first Sunday
   of November (p. 688), is not offered.

## Where to change a rule

- `utils.py`: Easter and Advent.
- `models.py`: how each kind of day gets its date (`SanctoraleCommemoration` for fixed dates, `TemporaleCommemoration`
  for days counted from Easter, `SanctoraleBasedCommemoration` for weekdays near a date).
- `calculations.py`: `CalendarDate.process_transfers` (sections 4 and 5), `keep_one_feast` (the choices offered),
  `ChurchYear._transfer_commemorations` (3), `fast_day` (9), `ChurchYear._set_season` (2)
  and `SetNamesAndCollects` (6 and 7).
- The admin: ranks, colors, seasons, propers and the days themselves. Changes there are not in the repository.

The database also holds the 1979 calendar of The Episcopal Church (`TEC_BCP1979_LFF2006`), with its own ranks. The app
does not use it.
