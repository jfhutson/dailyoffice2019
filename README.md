# Waiting for the production site

Finished work for the production site, [dailyoffice2019.com](https://www.dailyoffice2019.com). Each branch could become a pull request on [the production repository](https://github.com/blocher/dailyoffice2019), and waits here until you decide to send it.

**On hold since December 24, 2026: no new pull requests on the production repository for now.** Eleven are open there and waiting for a first review.

The corrections to the 2019 lectionary have a checklist of their own: [2019-lectionary-corrections.md](2019-lectionary-corrections.md). New wording for the About page, which only the production admin can change, is in [about-page-corrections.md](about-page-corrections.md).

## Reading the tables

- A **branch** link shows what the branch changes, without the branch it builds on. Looking at it doesn't open a pull request.
- **Test site** says whether [the test site](https://jfhutson.github.io/dailyoffice2019/) has the branch. That site reads the production site's data, so what a branch changes on the server is only imitated there.
- **Ready** means that the branch contains the latest production version (December 5) and that its own tests passed on December 24.
- **Overlaps** means that it changes some of the same lines as an open pull request. Whichever is merged second has to be joined by hand first.

When you start sending again, go down the page: corrections first, then the small settings requested in issues, two or three at a time.

## 1. Corrections

| Branch | What it does | Needs first | Test site | State |
|---|---|---|---|---|
| [`lectionary-2019-corrections`](https://github.com/jfhutson/dailyoffice2019/compare/master...lectionary-2019-corrections) | Corrects the lessons and psalms of the 2019 lectionary that differ from the book ([numbers 1 to 23](2019-lectionary-corrections.md)) |  | No | Waiting for your check; overlaps [#360](https://github.com/blocher/dailyoffice2019/pull/360) |
| [`esv-last-verses`](https://github.com/jfhutson/dailyoffice2019/compare/master...esv-last-verses) | Reads ESV lessons to their last verse ([numbers 24 to 31](2019-lectionary-corrections.md#eight-esv-lessons-that-stop-early)) |  | Yes, but nothing to see | Ready |
| [`hide-national-days`](https://github.com/jfhutson/dailyoffice2019/compare/master...hide-national-days) | Shows only the national days the reader chose ([issue 33](https://github.com/blocher/dailyoffice2019/issues/33)) |  | No | Ready; overlaps [#360](https://github.com/blocher/dailyoffice2019/pull/360) |
| [`import-passage-chapters`](https://github.com/jfhutson/dailyoffice2019/compare/master...import-passage-chapters) | Keeps each part of a citation in its own chapter when scripture is imported |  | Yes, but nothing to see | Ready; it was [#362](https://github.com/blocher/dailyoffice2019/pull/362), closed on December 23 |
| [`intercessions-rubric`](https://github.com/jfhutson/dailyoffice2019/compare/master...intercessions-rubric) | Adds the book's rubric for other intercessions at Midday Prayer and Compline (pp. 38 and 64) |  | Yes | Ready |
| [`calendar-book-corrections`](https://github.com/jfhutson/dailyoffice2019/compare/master...calendar-book-corrections) | Brings the calendar into line with the book: Pentecost is in the Easter season with its own texts (pp. 28, 30 and 614), All Saints' Day has its antiphon (p. 30), the commemorations are those of pp. 691-712 (six added, two removed, Herman moved, Boniface in the Anglican column), Canada's All Saints' Sunday is offered (p. 688), and O Dayspring is spelled correctly |  | Yes | Ready; tested on December 28. It deletes Adoniram Judson and Elizabeth Fry, with their biographies, from the production database. Overlaps [#360](https://github.com/blocher/dailyoffice2019/pull/360) and `lectionary-2019-corrections`. When it is merged, take "Known differences" out of `calendar-rules` |
| [`docs-corrections`](https://github.com/jfhutson/dailyoffice2019/compare/master...docs-corrections) | Corrects the setup instructions in the README files, adds two missing database steps, and replaces the outdated Copilot instructions with a pointer to `AGENTS.md` |  | No, documentation only | Ready; the database steps were tested on December 28 |
| [`calendar-rules`](https://github.com/jfhutson/dailyoffice2019/compare/master...calendar-rules) | Explains how the calendar is made, with the prayer book page or other source for each rule, and lists where it differs from the book | [#360](https://github.com/blocher/dailyoffice2019/pull/360), which it describes | No, documentation only | Waiting for your check |

Still to be cut out of `reading-length` as a small branch: when the Sunday lessons are read in the Office, "Full" gives the short form and "Abbreviated" the long one ([the fix](https://github.com/jfhutson/dailyoffice2019/commit/dc875e74d)).

## 2. Small settings requested in issues

| Branch | What it does | Needs first | Test site | State |
|---|---|---|---|---|
| [`share-link-undo`](https://github.com/jfhutson/dailyoffice2019/compare/master...share-link-undo) | Lets a reader undo the settings that a share link brought ([issue 16](https://github.com/blocher/dailyoffice2019/issues/16)) |  | No | Ready |
| [`setting-presets`](https://github.com/jfhutson/dailyoffice2019/compare/share-link-undo...setting-presets) | Presets for the Daily Office settings ([issue 12](https://github.com/blocher/dailyoffice2019/issues/12)) | `share-link-undo` | No | Ready |
| [`creed-confession-offices`](https://github.com/jfhutson/dailyoffice2019/compare/master...creed-confession-offices) | Chooses the offices at which the Confession and the Creed are said ([issue 2](https://github.com/blocher/dailyoffice2019/issues/2)) |  | No | Ready |
| [`split-lessons`](https://github.com/jfhutson/dailyoffice2019/compare/master...split-lessons) | Divides the two lessons between Morning and Evening Prayer ([issue 17](https://github.com/blocher/dailyoffice2019/issues/17)) |  | No | Ready |
| [`commemoration-collects`](https://github.com/jfhutson/dailyoffice2019/compare/master...commemoration-collects) | Leaves out the collects of lesser commemorations (part of [issue 3](https://github.com/blocher/dailyoffice2019/issues/3)) |  | No | Ready |
| [`morning-prayer-principal-liturgy`](https://github.com/jfhutson/dailyoffice2019/compare/master...morning-prayer-principal-liturgy) | The Eucharistic lectionary is substituted only at Morning Prayer, when it is the principal liturgy: on holy days alone, or on holy days and Sundays. Either way a weekday with a lesser saint has that saint's psalm and lessons |  | Yes | Ready, tested on December 28 |
| [`further-reading`](https://github.com/jfhutson/dailyoffice2019/compare/biography-links...further-reading) | Folds the biography links under the saints into a closed list, "Further reading", with Wikipedia first | [#361](https://github.com/blocher/dailyoffice2019/pull/361), which it could also join | Yes | Ready, tested on December 28 |

## 3. Older lectionaries

| Branch | What it does | Needs first | Test site | State |
|---|---|---|---|---|
| [`lectionary-1979`](https://github.com/jfhutson/dailyoffice2019/compare/esv-last-verses...lectionary-1979) | The 1979 lectionary (TEC), with the eves of apostles and evangelists. Also marks the 1979 Prayer Book as TEC in the note on typefaces | `esv-last-verses` | Yes | Ready |
| [`historic-lectionaries`](https://github.com/jfhutson/dailyoffice2019/compare/lectionary-1979...historic-lectionaries) | The 1928 Prayer Book's lectionaries of 1928 and 1945, and the REC's of 2005 ([issue 6](https://github.com/blocher/dailyoffice2019/issues/6), [issue 28](https://github.com/blocher/dailyoffice2019/issues/28), [issue 226](https://github.com/blocher/dailyoffice2019/issues/226)) | `lectionary-1979` | Yes | Ready |
| [`midday-supplement-1979`](https://github.com/jfhutson/dailyoffice2019/compare/historic-lectionaries...midday-supplement-1979) | Midday readings that complete the Bible beside the 1979 lectionary | `historic-lectionaries` | Yes | Ready |
| [`midday-displaced-lessons`](https://github.com/jfhutson/dailyoffice2019/compare/midday-supplement-1979...midday-displaced-lessons) | The 1979 lessons that holy days displace are made up at Midday, on days without a supplementary reading | `midday-supplement-1979` | Yes | Ready, tested on December 27 |
| [`readings-alternative-lectionary`](https://github.com/jfhutson/dailyoffice2019/compare/historic-lectionaries...readings-alternative-lectionary) | The Readings page and its audio follow the lectionary chosen for Morning and Evening Prayer | `historic-lectionaries` | Yes | Ready, tested on December 26; overlaps [#359](https://github.com/blocher/dailyoffice2019/pull/359), [#360](https://github.com/blocher/dailyoffice2019/pull/360) |
| [`eucharist-alternative-lectionary`](https://github.com/jfhutson/dailyoffice2019/compare/readings-alternative-lectionary...eucharist-alternative-lectionary) | The Readings page's Holy Eucharist follows it too: the 1979 Prayer Book's own three-year table, or the Epistles and Gospels of 1928 or of the Reformed Episcopal Church | `readings-alternative-lectionary` | Yes | Ready, tested on December 26; overlaps [#359](https://github.com/blocher/dailyoffice2019/pull/359), [#360](https://github.com/blocher/dailyoffice2019/pull/360) |
| [`morning-prayer-eucharist-1979`](https://github.com/jfhutson/dailyoffice2019/compare/eucharist-alternative-lectionary...morning-prayer-eucharist-1979) | With the Eucharistic lectionary at Morning Prayer, the 1979 lectionary brings the 1979 Prayer Book's own Eucharistic psalm and lessons (the comparison also shows `morning-prayer-principal-liturgy`, which is merged into it) | `eucharist-alternative-lectionary`, `morning-prayer-principal-liturgy` | Yes | Ready, tested on December 28 |
| [`readings-lesser-saints`](https://github.com/jfhutson/dailyoffice2019/compare/morning-prayer-eucharist-1979...readings-lesser-saints) | With the Eucharistic lectionary at Morning Prayer, the Readings page and its audio have a lesser saint's psalm and lessons at Morning Prayer, as the Office has | `morning-prayer-eucharist-1979` | Yes | Ready, tested on December 29 |

## 4. Other features

| Branch | What it does | Needs first | Test site | State |
|---|---|---|---|---|
| [`daily-examen`](https://github.com/jfhutson/dailyoffice2019/compare/master...daily-examen) | A Daily Examen at Evening Prayer or Compline, before the Confession or, by choice at each office, in its place |  | Yes | Ready, tested on December 26 |
| [`patristic-readings`](https://github.com/jfhutson/dailyoffice2019/compare/daily-examen...patristic-readings) | Readings from the Fathers, the Rule of St. Benedict and others beside Scripture ([issue 30](https://github.com/blocher/dailyoffice2019/issues/30)) | `daily-examen` | Yes | Ready |
| [`gloria-patri`](https://github.com/jfhutson/dailyoffice2019/compare/master...gloria-patri) | The Gloria Patri after each psalm, by choice |  | Yes | Ready |
| [`aelfric-customary`](https://github.com/jfhutson/dailyoffice2019/compare/gloria-patri...aelfric-customary) | The Saint Aelfric Customary as an option for every office | `gloria-patri` | Yes | To finish: a test still expects 16 audio variants and there are now 15; [fork issue 19](https://github.com/jfhutson/dailyoffice2019/issues/19) lists parts not yet added; overlaps [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#356](https://github.com/blocher/dailyoffice2019/pull/356) |
| [`settings-tabs`](https://github.com/jfhutson/dailyoffice2019/compare/master...settings-tabs) | Settings sorted by topic, with a choice between the Daily Office and Family Prayer |  | Yes | Ready; overlaps [#345](https://github.com/blocher/dailyoffice2019/pull/345), [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#348](https://github.com/blocher/dailyoffice2019/pull/348) |
| [`reading-length`](https://github.com/jfhutson/dailyoffice2019/compare/settings-tabs...reading-length) | Full or abbreviated lessons, chosen for each service (the link also shows `daily-examen`) | `daily-examen`, `settings-tabs` | Yes | To finish: lacks the newest commit of `settings-tabs`; overlaps [#345](https://github.com/blocher/dailyoffice2019/pull/345), [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#348](https://github.com/blocher/dailyoffice2019/pull/348), [#360](https://github.com/blocher/dailyoffice2019/pull/360) |
| [`combined-settings`](https://github.com/jfhutson/dailyoffice2019/compare/reading-length...combined-settings) | The Collects in one row of the settings, the Great Litany in another | `reading-length` | Yes | To finish with `reading-length`; overlaps [#345](https://github.com/blocher/dailyoffice2019/pull/345), [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#348](https://github.com/blocher/dailyoffice2019/pull/348), [#360](https://github.com/blocher/dailyoffice2019/pull/360) |
| [`canticle-days`](https://github.com/jfhutson/dailyoffice2019/compare/master...canticle-days) | Says when each canticle is said |  | Yes | Ready |
| [`liturgical-colors`](https://github.com/jfhutson/dailyoffice2019/compare/master...liturgical-colors) | Names every color that may be used on a day ("purple or red" for the Holy Innocents), and explains the colors on the About page; the server is unchanged |  | Yes | Ready, tested on December 27; overlaps [#360](https://github.com/blocher/dailyoffice2019/pull/360) |
| [`psalm-cycles`](https://github.com/jfhutson/dailyoffice2019/compare/master...psalm-cycles) | Shows when each psalm is prayed |  | Yes | Ready; overlaps [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#364](https://github.com/blocher/dailyoffice2019/pull/364) |
| [`psalm-argumenta`](https://github.com/jfhutson/dailyoffice2019/compare/master...psalm-argumenta) | A short early or medieval summary beside each psalm |  | Yes | Ready; overlaps [#345](https://github.com/blocher/dailyoffice2019/pull/345), [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#348](https://github.com/blocher/dailyoffice2019/pull/348) |
| [`red-text`](https://github.com/jfhutson/dailyoffice2019/compare/master...red-text) | Everything that isn't said, in red |  | Yes | Ready; overlaps [#345](https://github.com/blocher/dailyoffice2019/pull/345), [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#348](https://github.com/blocher/dailyoffice2019/pull/348) |
| [`hymns`](https://github.com/jfhutson/dailyoffice2019/compare/master...hymns) | The office hymns ([issue 31](https://github.com/blocher/dailyoffice2019/issues/31)) |  | Yes | Ready; overlaps [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#348](https://github.com/blocher/dailyoffice2019/pull/348), [#353](https://github.com/blocher/dailyoffice2019/pull/353), [#360](https://github.com/blocher/dailyoffice2019/pull/360) |
| [`hymn-tunes`](https://github.com/jfhutson/dailyoffice2019/compare/hymns...hymn-tunes) | The tunes of the hymns, printed and played | `hymns` | Yes | Ready; overlaps [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#348](https://github.com/blocher/dailyoffice2019/pull/348), [#353](https://github.com/blocher/dailyoffice2019/pull/353), [#360](https://github.com/blocher/dailyoffice2019/pull/360) |
| [`compline-hymns`](https://github.com/jfhutson/dailyoffice2019/compare/hymns...compline-hymns) | The Sarum Breviary's hymns for Compline through the year | `hymns` | No | Ready; small conflicts with `hymn-tunes` in two files |
| [`hymn-selection`](https://github.com/jfhutson/dailyoffice2019/compare/compline-hymns...hymn-selection) | Hymns of Mattins, Lauds, Prime, Terce and None for Morning and Midday Prayer, one a day by a fixed rule; Bishop Ken's three hymns as a second choice | `compline-hymns` | No | Ready; will conflict with `hymn-tunes` where `compline-hymns` does |
| [`hours-hymns`](https://github.com/jfhutson/dailyoffice2019/compare/hymn-selection...hours-hymns) | A hymn of its own for each of the eight hours | `hymn-selection`, `eight-hours` | No | Ready; the comparison also shows `eight-hours`, which is merged into it |
| [`hymns-with-readings`](https://github.com/jfhutson/dailyoffice2019/compare/hours-hymns...hymns-with-readings) | Hymns move from their switch in Display to the Additional Readings setting, renamed Additional Readings and Hymns, with a choice of Sarum or Bishop Ken's hymns | `hours-hymns`, `patristic-readings` | Yes: migration 0042 | Ready; the comparison also shows `patristic-readings`, which is merged into it |
| [`office-chant`](https://github.com/jfhutson/dailyoffice2019/compare/master...office-chant) | Chant for the offices and canticles, with playback ([issue 11](https://github.com/blocher/dailyoffice2019/issues/11)) |  | Yes | Ready; overlaps [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#348](https://github.com/blocher/dailyoffice2019/pull/348), [#353](https://github.com/blocher/dailyoffice2019/pull/353) |
| [`saint-images`](https://github.com/jfhutson/dailyoffice2019/compare/master...saint-images) | Pictures of the saints, approved in the admin; the Android calendar widget, made large enough, shows the day's |  | Yes | Ready; the widget needs a new release of the app; overlaps [#361](https://github.com/blocher/dailyoffice2019/pull/361) and, in `TodayWidget.kt`, `widget-feast-choice` |
| [`eight-hours`](https://github.com/jfhutson/dailyoffice2019/compare/master...eight-hours) | The four offices divided into the eight historic hours, Matins to Compline, by choice, with a page on where the hours come from; the server is unchanged |  | Yes | Ready, tested on December 26; overlaps [#360](https://github.com/blocher/dailyoffice2019/pull/360) |
| [`prayer-reminders`](https://github.com/jfhutson/dailyoffice2019/compare/master...prayer-reminders) | Daily prayer reminders in the iPhone and Android apps |  | No, only in the phone apps | Ready; needs a new release of the apps |

## 5. Waiting for a pull request that is already open

Each of these builds on one of the eleven, so it can only be sent after that one is merged.

| Branch | What it does | Waits for | Test site | State |
|---|---|---|---|---|
| [`sunday-holy-days-setting`](https://github.com/jfhutson/dailyoffice2019/compare/test-site...sunday-holy-days-setting) | A setting, Holy Days on Sundays: on (the default) keeps a holy day on its Sunday, off keeps the Sunday and moves the holy day to Monday. The branch starts from the test site, so for a pull request the last commit has to be moved to a branch of its own | [#360](https://github.com/blocher/dailyoffice2019/pull/360), `settings-tabs` | Yes | Ready, tested on December 28 |
| [`commemoration-choice`](https://github.com/jfhutson/dailyoffice2019/compare/feast-choice...commemoration-choice) | A weekday with an optional commemoration keeps one of the two, by the reader's choice: the commemoration by default, but not on an Ember, Rogation or national day. The list says which choices are holy days and which optional commemorations. The rules for holy days are unchanged | [#360](https://github.com/blocher/dailyoffice2019/pull/360) | Yes | Ready, tested on December 29 |
| [`day-name-below-date`](https://github.com/jfhutson/dailyoffice2019/compare/feast-choice...day-name-below-date) | Names the day directly below its date, after the choice of feast when there is one, and lists the day in the season under a feast no longer; the server is unchanged | [#360](https://github.com/blocher/dailyoffice2019/pull/360) | Yes | Ready, tested on December 28 |
| [`widget-feast-choice`](https://github.com/jfhutson/dailyoffice2019/compare/feast-choice...widget-feast-choice) | The Android calendar widget names the feast the reader keeps | [#360](https://github.com/blocher/dailyoffice2019/pull/360) | Yes | Ready; needs a new release of the app |
| [`sign-of-the-cross-options`](https://github.com/jfhutson/dailyoffice2019/compare/sign-of-the-cross...sign-of-the-cross-options) | Chooses the places where the sign of the cross is shown | [#348](https://github.com/blocher/dailyoffice2019/pull/348) | Yes | Ready |
| [`engraved-initials`](https://github.com/jfhutson/dailyoffice2019/compare/drop-caps...engraved-initials) | Initials on or off, in three styles, each shown with an example and its source in the setting: painted (scenes from old manuscripts for psalms, canticles and 19 fixed prayers, and a painted alphabet for every other text), red woodcuts, or black and white (scenes engraved for a Prayer Book of 1843) | [#346](https://github.com/blocher/dailyoffice2019/pull/346) | Yes | Ready |
| [`initials-beside-text`](https://github.com/jfhutson/dailyoffice2019/compare/drop-caps...initials-beside-text) | Sets titles and text beside their painted initials in the book view | [#346](https://github.com/blocher/dailyoffice2019/pull/346) | Yes | Ready |
| [`ebook-initials`](https://github.com/jfhutson/dailyoffice2019/compare/ebook...ebook-initials) | The initials in the e-book, by the reader's setting: off, painted, woodcuts, or black and white ([fork issue 32](https://github.com/jfhutson/dailyoffice2019/issues/32)) | [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#347](https://github.com/blocher/dailyoffice2019/pull/347), `engraved-initials` | Yes | Ready |
| [`ebook-red-text`](https://github.com/jfhutson/dailyoffice2019/compare/ebook...ebook-red-text) | Red rubrics in the e-book | [#347](https://github.com/blocher/dailyoffice2019/pull/347), `red-text` | Yes | Ready |
| [`occasional-prayers`](https://github.com/jfhutson/dailyoffice2019/compare/intercessions...occasional-prayers) | An Occasional Prayers page, linked from the office | [#353](https://github.com/blocher/dailyoffice2019/pull/353) | Yes | Ready |
| [`additional-occasional-prayers`](https://github.com/jfhutson/dailyoffice2019/compare/occasional-prayers...additional-occasional-prayers) | 184 traditional prayers from other books in the Occasional Prayers, off by default, each with a link to its source | `occasional-prayers` | Yes | Ready |
| [`additional-prayers-contemporary`](https://github.com/jfhutson/dailyoffice2019/compare/additional-occasional-prayers...additional-prayers-contemporary) | Contemporary versions of the 184 prayers, shown when contemporary language is chosen, with a note that Claude lightly edited them | `additional-occasional-prayers` | Yes | Ready |
| [`additional-prayers-subcategories`](https://github.com/jfhutson/dailyoffice2019/compare/additional-prayers-contemporary...additional-prayers-subcategories) | With those prayers on, the six sections with more than 20 prayers are divided by subject into subcategories that fold | `additional-prayers-contemporary` | No | Ready |
| [`additional-occasional-prayers-5`](https://github.com/jfhutson/dailyoffice2019/compare/additional-occasional-prayers...additional-occasional-prayers-5) | 35 more of those prayers, for the nation: elections, those who govern, national days | `additional-occasional-prayers` | No | Being reviewed |
| [`prayermate-import`](https://github.com/jfhutson/dailyoffice2019/compare/intercessions...prayermate-import) | Brings prayers from PrayerMate into My intercessions | [#353](https://github.com/blocher/dailyoffice2019/pull/353) | No | Ready |
| [`acna-cycle-of-prayer`](https://github.com/jfhutson/dailyoffice2019/compare/intercessions...acna-cycle-of-prayer) | The ACNA Cycle of Prayer in My intercessions | [#353](https://github.com/blocher/dailyoffice2019/pull/353) | Yes | Ready; its dates end on August 29, 2027 |
| [`diocesan-cycle-of-prayer`](https://github.com/jfhutson/dailyoffice2019/compare/acna-cycle-of-prayer...diocesan-cycle-of-prayer) | A diocese's cycle of prayer in My intercessions | [#353](https://github.com/blocher/dailyoffice2019/pull/353), `acna-cycle-of-prayer` | Yes | Ready, but its dates end soon: Fort Worth January 31, 2027, Living Word March 6, Mid-Atlantic March 13, Pittsburgh January 1, 2028 |
| [`settings-sync`](https://github.com/jfhutson/dailyoffice2019/compare/master...settings-sync) | Optional Google sign-in, on the web and in the Android app, that syncs settings between devices. Needs a Firebase project (steps in `app/README.md`) |  | Yes | Ready |
| [`intercessions-sync`](https://github.com/jfhutson/dailyoffice2019/compare/settings-sync...intercessions-sync) | My intercessions sync with the same sign-in; the lists of two devices are combined | [#353](https://github.com/blocher/dailyoffice2019/pull/353), `settings-sync` | Yes | Ready |
| [`ebook-intercessions`](https://github.com/jfhutson/dailyoffice2019/compare/ebook-initials...ebook-intercessions) | My intercessions in the e-book | [#345](https://github.com/blocher/dailyoffice2019/pull/345), [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#347](https://github.com/blocher/dailyoffice2019/pull/347), [#353](https://github.com/blocher/dailyoffice2019/pull/353) | Yes | To rebuild on `ebook-initials` |
| [`ebook-cycles-of-prayer`](https://github.com/jfhutson/dailyoffice2019/compare/ebook-intercessions...ebook-cycles-of-prayer) | The cycles of prayer in the e-book, and the list of My intercessions included unless unticked | `ebook-intercessions`, `diocesan-cycle-of-prayer` | Yes | To rebuild with `ebook-intercessions` |
| [`ebook-occasional-prayers`](https://github.com/jfhutson/dailyoffice2019/compare/ebook-intercessions...ebook-occasional-prayers) | The Occasional Prayers at the back of the e-book | `ebook-intercessions`, `occasional-prayers` | Yes | To rebuild with `ebook-intercessions` |
| [`saint-pictures-office`](https://github.com/jfhutson/dailyoffice2019/compare/saint-images...saint-pictures-office) | The saint's picture on the office pages | `saint-images` and several of the eleven | Yes | To rebuild: it contains code that is only for the test site |

## 6. Already sent

Open on the production repository since December 16 to 23. Anything pushed to one of these branches changes its pull request at once.

| Pull request | Branch | What it does |
|---|---|---|
| [#344](https://github.com/blocher/dailyoffice2019/pull/344) | `hide-opening-chapter-number` | A reading doesn't repeat its chapter number at the start |
| [#345](https://github.com/blocher/dailyoffice2019/pull/345) | `verse-numbers-setting` | A setting to hide the verse numbers; contains [#344](https://github.com/blocher/dailyoffice2019/pull/344) |
| [#346](https://github.com/blocher/dailyoffice2019/pull/346) | `drop-caps` | Painted, woodcut and Lombardic initials |
| [#347](https://github.com/blocher/dailyoffice2019/pull/347) | `ebook` | A season of the offices as an e-book |
| [#348](https://github.com/blocher/dailyoffice2019/pull/348) | `sign-of-the-cross` | The sign of the cross |
| [#353](https://github.com/blocher/dailyoffice2019/pull/353) | `intercessions` | My intercessions, a personal prayer list in the office |
| [#356](https://github.com/blocher/dailyoffice2019/pull/356) | `canticle-psalm-98` | Skips the Cantate Domino when Psalm 98 is appointed |
| [#359](https://github.com/blocher/dailyoffice2019/pull/359) | `fix/html-em-readings` | Italics in the titles of readings |
| [#360](https://github.com/blocher/dailyoffice2019/pull/360) | `feast-choice` | Keeps holy days on their Sundays, and chooses which feast to keep when two fall on one day |
| [#361](https://github.com/blocher/dailyoffice2019/pull/361) | `biography-links` | Links to biographies in Commemoration Info |
| [#364](https://github.com/blocher/dailyoffice2019/pull/364) | `family-psalms-translation` | Midday Prayer, Compline and Family Prayer use the Psalms Translation setting |

The branch [`all-together`](https://github.com/jfhutson/dailyoffice2019/tree/all-together) holds the eleven merged and tested together, and the description of [#344](https://github.com/blocher/dailyoffice2019/pull/344) gives an order for merging them.

## 7. Not for sending

- **Replaced by a newer branch:** `psalm-initials` (it is part of [#346](https://github.com/blocher/dailyoffice2019/pull/346)), `ebook-cover-lines` (it is part of [#347](https://github.com/blocher/dailyoffice2019/pull/347)), `ebook-woodcut-initials` (by `ebook-initials`), `prayer-initials` (by `engraved-initials`), `incorporate-chant` (by `office-chant`).
- **Only for the fork:** `test-site`, `all-together`, every branch whose name ends in `-test-site`, `test-site-patristic-readings`, `backup/master-2026-12-22`, `gh-pages`, `pr-screenshots`, `tmp-prayer-reminders-ci`, `upstream-backlog` (this one).

## What has to be done on the production server

The usual deployment also runs the database changes. These branches need something more:

| Branch | After the deployment |
|---|---|
| `esv-last-verses` | `python manage.py reimport_esv_scripture --passage "Sirach 17"`, and the same for `III John 1-15`, `Judith 8`, `Judith 15`, `Sirach 1`, `Sirach 10`, `Sirach 34` and `Wisdom 8` |
| `lectionary-1979`, `historic-lectionaries`, `midday-supplement-1979`, `eucharist-alternative-lectionary`, `aelfric-customary` | `python manage.py import_scripture`, once for all of them. It fetches only the passages that have no text yet |
| `lectionary-2019-corrections` | Nothing at once. The next `import_scripture` fills in any translation that the correction couldn't make from the texts already stored |
| `calendar-book-corrections` | Write the lives of the six commemorations that it adds, in the admin. Until then they show only a name and a collect. Then `python manage.py generate_calendar_feeds`, for the subscribed calendars |
| `saint-images` | `python manage.py fetch_saint_images`, then approve the pictures in the admin |

## Database changes with the same number

These branches each add an office database change numbered 0040, and so does [#361](https://github.com/blocher/dailyoffice2019/pull/361): `lectionary-2019-corrections`, `commemoration-collects`, `morning-prayer-principal-liturgy`, `creed-confession-offices`, `split-lessons`, `daily-examen`, `gloria-patri`, `aelfric-customary` and `lectionary-1979`. After one of them is merged, the next has to be renumbered. That is a small job and belongs to sending it.

`calendar-book-corrections` and `saint-images` each add a calendar database change numbered 0017, with the same consequence.

## Keeping this list

- A branch gets its row on the day it is finished and pushed. Ideas and bugs stay in [the fork's issues](https://github.com/jfhutson/dailyoffice2019/issues).
- To send one: bring it up to the latest production version, run its tests, look at it once more, then open the pull request. Its row moves to section 6, and goes away when it is merged.
- Review with the branch links, not with pull requests inside the fork. Merging one there would put the feature on `master`, which has to stay a copy of the production repository's.
- When the production code changes, update `test-site` first, and a waiting branch only when its turn comes.
- This branch holds only these three files and shares no history with the others, so it can't be merged into one of them by accident.
