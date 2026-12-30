# Waiting for the production site

Finished work for the production site, [dailyoffice2019.com](https://www.dailyoffice2019.com). Each `feature/` branch is meant to become one pull request on [the production repository](https://github.com/blocher/dailyoffice2019), and waits here until you decide to send it.

**On hold since December 24, 2026: no new pull requests on the production repository for now.** Eleven are open there and waiting for a first review.

The corrections to the 2019 lectionary have a checklist of their own: [2019-lectionary-corrections.md](2019-lectionary-corrections.md). New wording for the About page, which only the production admin can change, is in [about-page-corrections.md](about-page-corrections.md).

## Reading the tables

- A **branch** link shows what the branch changes, without the branch it builds on. Looking at it doesn't open a pull request.
- **Test site** says whether [the test site](https://jfhutson.github.io/dailyoffice2019/) has the branch. That site reads the production site's data, so what a branch changes on the server is only imitated there.
- **Made from** names the older, separate branches that a feature branch joins. They are kept, but no longer have rows of their own.
- **Needs first** is what has to be merged before it, including anything that needs in turn.
- **Ready** means that the branch contains the latest production version (December 5), builds for the web, and passed all its tests on December 30, apart from the one test that `feature/fix-offline-test` mends. None of the feature branches has yet been looked at in a browser, run on real data or built as a phone app.
- **Overlaps** means that it changes some of the same lines as an open pull request. Whichever is merged second has to be joined by hand first.

When you start sending again, go down the page: `feature/fix-offline-test` first, then the other corrections, then the settings, two or three at a time.

## 1. Corrections

| Branch | What it does | Made from | Needs first | Test site | State |
|---|---|---|---|---|---|
| [`feature/fix-offline-test`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/fix-offline-test) | Mends `test_a_dated_urgent_change_does_not_make_everything_urgent`, a test that fails on the production code itself. Send this first, because the test fails on nearly every other branch without it | New |  | No, a test only | Ready |
| [`feature/fix-reading-length`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/fix-reading-length) | When the Sunday lessons are read in the Office, "Full" gave the short form and "Abbreviated" the long one | New (cut out of `reading-length`) |  | Yes | Ready |
| [`feature/scripture-import-fix`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/scripture-import-fix) | Keeps each part of a citation in its own chapter when scripture is imported | `import-passage-chapters` |  | Yes, but nothing to see | Ready; it was [#362](https://github.com/blocher/dailyoffice2019/pull/362), closed on December 23 |
| [`feature/intercessions-rubric`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/intercessions-rubric) | Adds the book's rubric for other intercessions at Midday Prayer and Compline (pp. 38 and 64) | `intercessions-rubric` |  | Yes | Ready |
| [`feature/docs-corrections`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/docs-corrections) | Corrects the setup instructions in the README files, adds two missing database steps, and replaces the outdated Copilot instructions with a pointer to `AGENTS.md` | `docs-corrections` |  | No, documentation only | Ready |
| [`feature/fix-stale-tab-navigation`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/fix-stale-tab-navigation) | A tab left open during a deployment now opens the page that was clicked, where before the first click only reloaded | `stale-tab-navigation` |  | No | Ready |
| [`feature/lectionary-2019-corrections`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/lectionary-2019-corrections) | Corrects the lessons and psalms of the 2019 lectionary that differ from the book ([numbers 1 to 23](2019-lectionary-corrections.md)) | `lectionary-2019-corrections` |  | No | **Waiting for your check**; overlaps [#360](https://github.com/blocher/dailyoffice2019/pull/360) |
| [`feature/calendar-corrections`](https://github.com/jfhutson/dailyoffice2019/compare/feature/lectionary-2019-corrections...feature/calendar-corrections) | Brings the calendar into line with the book: Pentecost is in the Easter season with its own texts (pp. 28, 30 and 614), All Saints' Day has its antiphon (p. 30), the commemorations are those of pp. 691-712 (six added, two removed, Herman moved, Boniface in the Anglican column), Canada's All Saints' Sunday is offered (p. 688), and O Dayspring is spelled correctly | `calendar-book-corrections` | `feature/lectionary-2019-corrections` | Yes | Ready after `feature/lectionary-2019-corrections`. **It deletes Adoniram Judson and Elizabeth Fry, with their biographies, from the production database.** Overlaps [#360](https://github.com/blocher/dailyoffice2019/pull/360). When it is merged, take "Known differences" out of `calendar-rules` |
| [`calendar-rules`](https://github.com/jfhutson/dailyoffice2019/compare/master...calendar-rules) (not a feature branch yet) | Explains how the calendar is made, with the prayer book page or other source for each rule, and lists where it differs from the book |  | [#360](https://github.com/blocher/dailyoffice2019/pull/360), which it describes | No, documentation only | **Waiting for your check** |

The ESV lessons that stop early ([numbers 24 to 31](2019-lectionary-corrections.md#eight-esv-lessons-that-stop-early)) are corrected in `feature/lectionary-1979` below, which needs them. To send that correction by itself, use the older branch `esv-last-verses`.

## 2. Settings

| Branch | What it does | Made from | Needs first | Test site | State |
|---|---|---|---|---|---|
| [`feature/setting-presets`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/setting-presets) | Presets for the Daily Office settings ([issue 12](https://github.com/blocher/dailyoffice2019/issues/12)), and an undo for the settings that a share link brought ([issue 16](https://github.com/blocher/dailyoffice2019/issues/16)) | `share-link-undo`, `setting-presets` |  | No | Ready |
| [`feature/creed-confession-offices`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/creed-confession-offices) | Chooses the offices at which the Confession and the Creed are said ([issue 2](https://github.com/blocher/dailyoffice2019/issues/2)) | `creed-confession-offices` |  | No | Ready |
| [`feature/split-lessons`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/split-lessons) | Divides the two lessons between Morning and Evening Prayer ([issue 17](https://github.com/blocher/dailyoffice2019/issues/17)) | `split-lessons` |  | No | Ready |
| [`feature/settings-tabs`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/settings-tabs) | Settings sorted by topic, with a choice between the Daily Office and Family Prayer | `settings-tabs` |  | Yes | Ready; overlaps [#345](https://github.com/blocher/dailyoffice2019/pull/345), [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#348](https://github.com/blocher/dailyoffice2019/pull/348) |
| [`feature/daily-examen`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/daily-examen) | A Daily Examen at Evening Prayer or Compline, before the Confession or, by choice at each office, in its place | `daily-examen` |  | Yes | Ready |
| [`feature/reading-length`](https://github.com/jfhutson/dailyoffice2019/compare/feature/settings-tabs...feature/reading-length) | Full or abbreviated lessons, chosen for each service; the Collects in one row of the settings, the Great Litany in another (the link also shows `feature/daily-examen` and `feature/fix-reading-length`) | `reading-length`, `combined-settings` | `feature/fix-reading-length`, `feature/settings-tabs`, `feature/daily-examen` | Yes | Ready; overlaps [#345](https://github.com/blocher/dailyoffice2019/pull/345), [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#348](https://github.com/blocher/dailyoffice2019/pull/348), [#360](https://github.com/blocher/dailyoffice2019/pull/360) |

## 3. Older lectionaries

| Branch | What it does | Made from | Needs first | Test site | State |
|---|---|---|---|---|---|
| [`feature/lectionary-1979`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/lectionary-1979) | The 1979 lectionary (TEC), with the eves of apostles and evangelists; marks the 1979 Prayer Book as TEC in the note on typefaces; reads ESV lessons to their last verse | `esv-last-verses`, `lectionary-1979` |  | Yes | Ready |
| [`feature/lectionaries-1928-1945-rec`](https://github.com/jfhutson/dailyoffice2019/compare/feature/lectionary-1979...feature/lectionaries-1928-1945-rec) | The 1928 Prayer Book's lectionaries of 1928 and 1945, and the REC's of 2005 ([issue 6](https://github.com/blocher/dailyoffice2019/issues/6), [issue 28](https://github.com/blocher/dailyoffice2019/issues/28), [issue 226](https://github.com/blocher/dailyoffice2019/issues/226)) | `historic-lectionaries` | `feature/lectionary-1979` | Yes | Ready |
| [`feature/midday-supplement-1979`](https://github.com/jfhutson/dailyoffice2019/compare/feature/lectionaries-1928-1945-rec...feature/midday-supplement-1979) | Midday readings that complete the Bible beside the 1979 lectionary; on days without one, the 1979 lessons that holy days displace are made up | `midday-supplement-1979`, `midday-displaced-lessons` | `feature/lectionaries-1928-1945-rec` | Yes | Ready |
| [`feature/lectionaries-readings-and-eucharist`](https://github.com/jfhutson/dailyoffice2019/compare/feature/lectionaries-1928-1945-rec...feature/lectionaries-readings-and-eucharist) | The Readings page, its audio and its Holy Eucharist follow the chosen lectionary. The Eucharistic lectionary is substituted only at Morning Prayer, when it is the principal liturgy: on holy days alone, or on holy days and Sundays. Either way a weekday with a lesser saint has that saint's psalm and lessons, on the Readings page too | `readings-alternative-lectionary`, `eucharist-alternative-lectionary`, `morning-prayer-principal-liturgy`, `morning-prayer-eucharist-1979`, `readings-lesser-saints` | `feature/lectionaries-1928-1945-rec` | Yes | Ready; overlaps [#359](https://github.com/blocher/dailyoffice2019/pull/359), [#360](https://github.com/blocher/dailyoffice2019/pull/360) |

## 4. Hymns, readings, chant and the hours

| Branch | What it does | Made from | Needs first | Test site | State |
|---|---|---|---|---|---|
| [`feature/eight-hours`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/eight-hours) | The four offices divided into the eight historic hours, Matins to Compline, by choice, with a page on where the hours come from; the server is unchanged | `eight-hours` |  | Yes | Ready; overlaps [#360](https://github.com/blocher/dailyoffice2019/pull/360) |
| [`feature/office-hymns`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/office-hymns) | The office hymns ([issue 31](https://github.com/blocher/dailyoffice2019/issues/31)): the Sarum Breviary's, one a day for Morning and Midday Prayer by a fixed rule, those for Compline through the year, and Bishop Ken's three as a second choice | `hymns`, `compline-hymns`, `hymn-selection` |  | Yes | Ready; overlaps [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#348](https://github.com/blocher/dailyoffice2019/pull/348), [#353](https://github.com/blocher/dailyoffice2019/pull/353), [#360](https://github.com/blocher/dailyoffice2019/pull/360) |
| [`feature/hymn-tunes`](https://github.com/jfhutson/dailyoffice2019/compare/feature/office-hymns...feature/hymn-tunes) | The tunes of the hymns, printed and played | `hymn-tunes` | `feature/office-hymns` | Yes | Ready; overlaps [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#348](https://github.com/blocher/dailyoffice2019/pull/348), [#353](https://github.com/blocher/dailyoffice2019/pull/353), [#360](https://github.com/blocher/dailyoffice2019/pull/360) |
| [`feature/patristic-readings`](https://github.com/jfhutson/dailyoffice2019/compare/feature/daily-examen...feature/patristic-readings) | Readings from the Fathers, the Rule of St. Benedict and others beside Scripture ([issue 30](https://github.com/blocher/dailyoffice2019/issues/30)) | `patristic-readings` | `feature/daily-examen` | Yes | Ready |
| [`feature/hymns-with-readings`](https://github.com/jfhutson/dailyoffice2019/compare/feature/hymn-tunes...feature/hymns-with-readings) | Hymns move from their switch in Display to the Additional Readings setting, renamed Additional Readings and Hymns, and each of the eight hours has a hymn of its own (the link also shows `feature/eight-hours` and `feature/patristic-readings`) | `hours-hymns`, `hymns-with-readings` | `feature/hymn-tunes`, `feature/eight-hours`, `feature/patristic-readings` | Yes | Ready |
| [`feature/office-chant`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/office-chant) | Chant for the offices and canticles, with playback ([issue 11](https://github.com/blocher/dailyoffice2019/issues/11)) | `office-chant` |  | Yes | Ready; overlaps [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#348](https://github.com/blocher/dailyoffice2019/pull/348), [#353](https://github.com/blocher/dailyoffice2019/pull/353) |
| [`feature/eight-hours-chant`](https://github.com/jfhutson/dailyoffice2019/compare/feature/office-chant...feature/eight-hours-chant) | The chant follows the eight hours (the link also shows `feature/eight-hours`) | `eight-hours-chant` | `feature/office-chant`, `feature/eight-hours` | Yes | Ready |

## 5. Psalms, saints and other features

| Branch | What it does | Made from | Needs first | Test site | State |
|---|---|---|---|---|---|
| [`feature/psalm-and-canticle-pages`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/psalm-and-canticle-pages) | Shows when each psalm is prayed and when each canticle is said, with a short early or medieval summary beside each psalm | `psalm-cycles`, `canticle-days`, `psalm-argumenta` |  | Yes | Ready; overlaps [#345](https://github.com/blocher/dailyoffice2019/pull/345), [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#348](https://github.com/blocher/dailyoffice2019/pull/348), [#364](https://github.com/blocher/dailyoffice2019/pull/364) |
| [`feature/gloria-patri`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/gloria-patri) | The Gloria Patri after each psalm, by choice | `gloria-patri` |  | Yes | Ready |
| [`feature/aelfric-customary`](https://github.com/jfhutson/dailyoffice2019/compare/feature/gloria-patri...feature/aelfric-customary) | The Saint Aelfric Customary as an option for every office | `aelfric-customary` | `feature/gloria-patri` | Yes | Tests pass; [fork issue 19](https://github.com/jfhutson/dailyoffice2019/issues/19) lists parts not yet added; overlaps [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#356](https://github.com/blocher/dailyoffice2019/pull/356) |
| [`feature/national-days-and-collects`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/national-days-and-collects) | Shows only the national days the reader chose ([issue 33](https://github.com/blocher/dailyoffice2019/issues/33)), and leaves out the collects of lesser commemorations (part of [issue 3](https://github.com/blocher/dailyoffice2019/issues/3)) | `hide-national-days`, `commemoration-collects` |  | No | Ready; overlaps [#360](https://github.com/blocher/dailyoffice2019/pull/360) |
| [`feature/liturgical-colors`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/liturgical-colors) | Names every color that may be used on a day ("purple or red" for the Holy Innocents), and explains the colors on the About page; the server is unchanged | `liturgical-colors` |  | Yes | Ready; overlaps [#360](https://github.com/blocher/dailyoffice2019/pull/360) |
| [`feature/red-text`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/red-text) | Everything that isn't said, in red | `red-text` |  | Yes | Ready; overlaps [#345](https://github.com/blocher/dailyoffice2019/pull/345), [#346](https://github.com/blocher/dailyoffice2019/pull/346), [#348](https://github.com/blocher/dailyoffice2019/pull/348) |
| [`feature/saint-images`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/saint-images) | Pictures of the saints, approved in the admin; the Android calendar widget, made large enough, shows the day's | `saint-images`, `widget-day-picture` |  | Yes | Ready; the widget needs a new release of the app; overlaps [#361](https://github.com/blocher/dailyoffice2019/pull/361) and, in `TodayWidget.kt`, `feature/widget-feast-choice` (the older branch `widget-day-picture` has the two joined) |
| [`feature/saint-pictures-office`](https://github.com/jfhutson/dailyoffice2019/compare/feature/saint-images...feature/saint-pictures-office) | The saint's picture on the office pages | `saint-pictures-office`, rebuilt without the code that is only for the test site | `feature/saint-images` | Yes | Ready |
| [`feature/prayer-reminders`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/prayer-reminders) | Daily prayer reminders in the iPhone and Android apps | `prayer-reminders` |  | No, only in the phone apps | Ready; needs a new release of the apps |
| [`feature/settings-sync`](https://github.com/jfhutson/dailyoffice2019/compare/master...feature/settings-sync) | Optional Google sign-in, on the web and in the Android app, that syncs settings between devices. Needs a Firebase project (steps in `app/README.md`) | `settings-sync` |  | Yes | Ready |

## 6. Waiting for a pull request that is already open

Each of these builds on one of the eleven, so it can only be sent after that one is merged.

| Branch | What it does | Made from | Needs first | Test site | State |
|---|---|---|---|---|---|
| [`feature/further-reading`](https://github.com/jfhutson/dailyoffice2019/compare/biography-links...feature/further-reading) | Folds the biography links under the saints into a closed list, "Further reading", with Wikipedia first | `further-reading` | [#361](https://github.com/blocher/dailyoffice2019/pull/361), which it could also join | Yes | Ready |
| [`feature/commemoration-choice`](https://github.com/jfhutson/dailyoffice2019/compare/feast-choice...feature/commemoration-choice) | A weekday with an optional commemoration keeps one of the two, by the reader's choice: the commemoration by default, but not on an Ember, Rogation or national day. The list says which choices are holy days and which optional commemorations. The day's name is directly below its date. The rules for holy days are unchanged | `commemoration-choice`, `day-name-below-date` | [#360](https://github.com/blocher/dailyoffice2019/pull/360) | Yes | Ready |
| [`feature/sunday-holy-days`](https://github.com/jfhutson/dailyoffice2019/compare/feature/commemoration-choice...feature/sunday-holy-days) | A setting, Holy Days on Sundays: on (the default) keeps a holy day on its Sunday, off keeps the Sunday and moves the holy day to Monday (the link also shows `feature/settings-tabs`) | `sunday-holy-days-setting`, moved off the test site | [#360](https://github.com/blocher/dailyoffice2019/pull/360), `feature/commemoration-choice`, `feature/settings-tabs` | Yes | Ready |
| [`feature/widget-feast-choice`](https://github.com/jfhutson/dailyoffice2019/compare/feast-choice...feature/widget-feast-choice) | The Android calendar widget names the feast the reader keeps | `widget-feast-choice` | [#360](https://github.com/blocher/dailyoffice2019/pull/360) | Yes | Ready; needs a new release of the app |
| [`feature/sign-of-the-cross-options`](https://github.com/jfhutson/dailyoffice2019/compare/sign-of-the-cross...feature/sign-of-the-cross-options) | Chooses the places where the sign of the cross is shown | `sign-of-the-cross-options` | [#348](https://github.com/blocher/dailyoffice2019/pull/348) | Yes | Ready |
| [`feature/initials-styles`](https://github.com/jfhutson/dailyoffice2019/compare/drop-caps...feature/initials-styles) | Initials on or off, in three styles, each shown with an example and its source in the setting: painted (scenes from old manuscripts for psalms, canticles and 19 fixed prayers, and a painted alphabet for every other text), red woodcuts, or black and white (scenes engraved for a Prayer Book of 1843). In the book view, titles and text stand beside their painted initials | `engraved-initials`, `initials-beside-text` | [#346](https://github.com/blocher/dailyoffice2019/pull/346) | Yes | Ready |
| [`feature/occasional-prayers`](https://github.com/jfhutson/dailyoffice2019/compare/intercessions...feature/occasional-prayers) | An Occasional Prayers page, linked from the office | `occasional-prayers` | [#353](https://github.com/blocher/dailyoffice2019/pull/353) | Yes | Ready |
| [`feature/additional-prayers`](https://github.com/jfhutson/dailyoffice2019/compare/feature/occasional-prayers...feature/additional-prayers) | 219 traditional prayers from other books in the Occasional Prayers, off by default, each with a link to its source; contemporary versions, with a note that Claude lightly edited them; sections with more than 20 prayers are divided by subject into subcategories that fold | `additional-occasional-prayers`, `additional-prayers-contemporary`, `additional-prayers-subcategories` | `feature/occasional-prayers` | Yes | Ready |
| [`feature/cycles-of-prayer`](https://github.com/jfhutson/dailyoffice2019/compare/intercessions...feature/cycles-of-prayer) | The ACNA Cycle of Prayer and a diocese's cycle of prayer in My intercessions | `acna-cycle-of-prayer`, `diocesan-cycle-of-prayer` | [#353](https://github.com/blocher/dailyoffice2019/pull/353) | Yes | Ready, but the dates end: Fort Worth January 31, 2027, Living Word March 6, Mid-Atlantic March 13, the ACNA August 29, Pittsburgh January 1, 2028 |
| [`feature/prayermate-import`](https://github.com/jfhutson/dailyoffice2019/compare/intercessions...feature/prayermate-import) | Brings prayers from PrayerMate into My intercessions | `prayermate-import` | [#353](https://github.com/blocher/dailyoffice2019/pull/353) | No | Ready |
| [`feature/intercessions-sync`](https://github.com/jfhutson/dailyoffice2019/compare/feature/settings-sync...feature/intercessions-sync) | My intercessions sync with the same sign-in; the lists of two devices are combined | `intercessions-sync` | [#353](https://github.com/blocher/dailyoffice2019/pull/353), `feature/settings-sync` | Yes | Ready |
| [`feature/ebook-initials`](https://github.com/jfhutson/dailyoffice2019/compare/ebook...feature/ebook-initials) | The initials in the e-book, by the reader's setting: off, painted, woodcuts, or black and white ([fork issue 32](https://github.com/jfhutson/dailyoffice2019/issues/32)) (the link also shows `feature/initials-styles`) | `ebook-initials` | [#347](https://github.com/blocher/dailyoffice2019/pull/347), `feature/initials-styles` | Yes | Ready |
| [`feature/ebook-red-text`](https://github.com/jfhutson/dailyoffice2019/compare/ebook...feature/ebook-red-text) | Red rubrics in the e-book (the link also shows `feature/red-text`) | `ebook-red-text` | [#347](https://github.com/blocher/dailyoffice2019/pull/347), `feature/red-text` | Yes | Ready |
| [`feature/ebook-prayers`](https://github.com/jfhutson/dailyoffice2019/compare/feature/ebook-initials...feature/ebook-prayers) | My intercessions, the cycles of prayer and the Occasional Prayers in the e-book (the link also shows the two branches it needs) | `ebook-intercessions`, `ebook-cycles-of-prayer`, `ebook-occasional-prayers`, rebuilt on `feature/ebook-initials` | [#353](https://github.com/blocher/dailyoffice2019/pull/353), `feature/ebook-initials`, `feature/occasional-prayers`, `feature/cycles-of-prayer` | Yes | Ready; the setting that hides verse numbers ([#345](https://github.com/blocher/dailyoffice2019/pull/345)) doesn't reach the e-book yet |

## 7. Already sent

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

## 8. Not for sending

- **Joined into feature branches on December 30:** every branch under "Made from" in sections 1 to 6. A later change to one of them has to be brought into its feature branch too.
- **Not yet in a feature branch:** work of December 30 that is only on the test site: the source of each reading (`claude/amazing-sagan-93iy05`), text that comes in under a letter with a tail (`claude/funny-curie-2j5tqa`, for `feature/initials-styles`) and the choice of the saints' pictures (`claude/dreamy-hawking-0roddn`, for `feature/saint-images`).
- **Replaced by a newer branch:** `psalm-initials` (it is part of [#346](https://github.com/blocher/dailyoffice2019/pull/346)), `ebook-cover-lines` (it is part of [#347](https://github.com/blocher/dailyoffice2019/pull/347)), `ebook-woodcut-initials` (by `feature/ebook-initials`), `prayer-initials` (by `feature/initials-styles`), `incorporate-chant` (by `feature/office-chant`).
- **Only for the fork:** `test-site`, `all-together`, every branch whose name ends in `-test-site`, `test-site-patristic-readings`, `backup/master-2026-12-22`, `gh-pages`, `pr-screenshots`, `tmp-prayer-reminders-ci`, `upstream-backlog` (this one).

## What has to be done on the production server

The usual deployment also runs the database changes. These branches need something more:

| Branch | After the deployment |
|---|---|
| `feature/lectionary-1979`, for the ESV's last verses | `python manage.py reimport_esv_scripture --passage "Sirach 17"`, and the same for `III John 1-15`, `Judith 8`, `Judith 15`, `Sirach 1`, `Sirach 10`, `Sirach 34` and `Wisdom 8` |
| `feature/lectionary-1979`, `feature/lectionaries-1928-1945-rec`, `feature/midday-supplement-1979`, `feature/lectionaries-readings-and-eucharist`, `feature/aelfric-customary` | `python manage.py import_scripture`, once for all of them. It fetches only the passages that have no text yet |
| `feature/lectionary-2019-corrections` | Nothing at once. The next `import_scripture` fills in any translation that the correction couldn't make from the texts already stored |
| `feature/calendar-corrections` | Write the lives of the six commemorations that it adds, in the admin. Until then they show only a name and a collect. Then `python manage.py generate_calendar_feeds`, for the subscribed calendars |
| `feature/saint-images` | `python manage.py fetch_saint_images`, then approve the pictures in the admin |

## Database changes with the same number

These branches each add an office database change numbered 0040, and so does [#361](https://github.com/blocher/dailyoffice2019/pull/361), which `feature/further-reading` contains: `feature/lectionary-2019-corrections`, `feature/national-days-and-collects`, `feature/creed-confession-offices`, `feature/split-lessons`, `feature/daily-examen`, `feature/gloria-patri`, `feature/aelfric-customary`, `feature/lectionary-1979`, `feature/lectionaries-readings-and-eucharist`. So do the branches built on them. After one of them is merged, the next has to be renumbered. That is a small job and belongs to sending it.

`feature/calendar-corrections` and `feature/saint-images` each add a calendar database change numbered 0017, with the same consequence.

## Keeping this list

- A finished branch gets a row on the day it is pushed, or joins the feature branch it belongs to, which is then tested again. Ideas and bugs stay in [the fork's issues](https://github.com/jfhutson/dailyoffice2019/issues).
- To send one: bring it up to the latest production version, run its tests, look at it once more, then open the pull request. Its row moves to section 7, and goes away when it is merged.
- Review with the branch links, not with pull requests inside the fork. Merging one there would put the feature on `master`, which has to stay a copy of the production repository's.
- When the production code changes, update `test-site` first, and a waiting branch only when its turn comes.
- This branch holds only these three files and shares no history with the others, so it can't be merged into one of them by accident.
