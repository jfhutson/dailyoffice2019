# app

## Project setup
```
npm ci
```

### Compiles and hot-reloads for development
```
npm run dev
```

### Compiles and minifies for production
```
npm run build
```

### Run your unit tests
```
npm run test:unit
```

### Run your end-to-end tests
```
npm run test:e2e
```

### Lints and fixes files
```
npm run lint
```

## Native builds with Capacitor

Native commands use Vite and the official Capacitor CLI; Vue CLI is no longer required.
Run these commands from `app/` after installing dependencies and the native platform toolchains.

Build the web app, sync the native projects, and create a signed native build:
```bash
npm run capacitor:build -- ios
npm run capacitor:build -- android
```
Signing options can be appended after the platform, as described in the
[Capacitor build documentation](https://capacitorjs.com/docs/cli/commands/build).

Build the web app, sync, and run on a device or simulator:
```bash
npm run capacitor:serve -- ios
npm run capacitor:serve -- android
```
`npm run ios` is a shortcut for the iOS run command. These commands run the bundled
web app by default. For live reload, start `npm run dev -- --host 0.0.0.0` in a
separate terminal, then run `npm run capacitor:serve -- ios --live-reload --host
<your-local-network-address> --port 5176` (or use `android`). See the
[Capacitor run documentation](https://capacitorjs.com/docs/cli/commands/run).

## Icons and splash screens

The app icon is the gold Jerusalem cross of the 2019 prayer book's cover on
oxblood leather, drawn as a vector in `store/scripts/build-icons.mjs`. That
script writes every icon and splash screen from it:

```bash
node store/scripts/build-icons.mjs
```

- iOS: a single-size `AppIcon` (1024px) with dark and tinted appearances, and
  the `Splash` launch image the launch storyboard and SplashScreen plugin use.
- Android: adaptive icons (leather background, cross foreground, and a vector
  monochrome layer for themed icons), legacy and round icons, the Android 12+
  splash icon (`splash_icon`, on `@color/splash_background`), and full-screen
  WebP splashes for older versions.
- `assets/`: matching sources for `@capacitor/assets`, plus store icons and
  Icon Composer layers in `store/icons/`.

Review the diff and preview both platforms after changing the art. Keep
`@capacitor/assets` as development tooling only; the build-icons script
replaces its iOS output, which used to fail on this project's catalogs.

The package-scoped override pins `@capacitor/assets`'s Sharp dependency to
`0.35.5`, addressing its reported image-library vulnerabilities; the icon and
store scripts use the same Sharp. Recheck the override when upstream publishes
a dependency update.

The native apps keep the splash up until the first page renders (`main.js`
hides it; `capacitor.config.ts` hides it after four seconds regardless).

## Initials

The **Initials** setting, in the Display panel and in Settings, opens each psalm,
canticle, reading and prayer with a large letter, as old prayer books do. It is off
by default. Switched on, it offers three styles, each with an example and a word on
where its letters come from: Painted, Woodcuts, and Engraved. This section is
for whoever works on it next.

### What opens with what

| Text | Painted (`color`) | Woodcuts (`woodcut`) | Engraved (`black`) |
| --- | --- | --- | --- |
| A psalm, or a section of Psalm 119 | Scene, or a letter among flowers if it has none, at the Latin title | Red woodcut, at the first verse | Engraving, at the first verse |
| A canticle | The same, at the Latin name | Red woodcut, at the first verse | Engraving, at the first verse |
| 19 fixed prayers, such as the Creed and the Lord's Prayer | Scene, beside the first words | Red woodcut | Engraving, for most of them |
| A collect of the day or the week, or a prayer of Midday or Compline | Letter among flowers | Red woodcut | Engraving, for most of them |
| 54 lessons, by the verse where they start, such as Romans 1 and John 13 | Scene, beside the first words | Red woodcut, three lines tall | Black Lombardic capital, two lines tall |
| Another reading or prayer, or any of the above without a picture | Letter among flowers, three lines tall | Red woodcut, three lines tall | Black Lombardic capital, two lines tall |
| An opening sentence, a grace or a closing blessing | Gold letter, two lines tall; a scene for the Grace | Red Lombardic capital, two lines tall | Engraving, for most of them |
| The Gloria Patri, versicles, absolutions without a picture, dismissals, later paragraphs of a reading | Gold letter, two lines tall | Red Lombardic capital, two lines tall | Black Lombardic capital |

- In the painted style, 12 prayers that are said every day have three or four scenes, which
  take turns: the Confession and the Absolution, the Creed, the Lord's Prayer, the General
  Thanksgiving, the Prayer of St. John Chrysostom, the Grace, and those of Compline. The
  order is random, but it follows from the date and the office, so the page, the book view
  and the e-book show the same one, whenever they are opened. No scene comes two days
  running at the same office, and Morning and Evening Prayer have different ones.
- A picture stands for the first letter of the words beside it, so it is used only
  where it is that letter. The engravings come from an English book, and the painted
  letters from Latin ones: those of the psalms and canticles stand at their Latin titles.
  Those of the prayers open other texts in the manuscripts. Each was chosen because it is
  the English prayer's first letter and its scene suits the prayer. So were those of the
  lessons, and 21 of them opened the same book or passage in the manuscript. A translation
  that starts a lesson with another letter has a letter among flowers.
- Each text has one initial. The Gloria Patri after a psalm or canticle has its own.
- Of prayers that follow one another only the first gets the larger letter. The others get
  the smaller one, or their picture.
- On the Readings page psalms open as readings do, without scenes.
- With woodcuts, no text has a picture. The engraved style has no woodcuts: a text
  without an engraving opens with a Lombardic capital, whatever it is.
- The painted alphabet has A to Z. A text in another script, or one that opens with an
  accented letter, keeps the woodcut or Lombardic initial.
- E-books follow the setting too, with the same pictures as the offices' pages. Where a painted
  letter is too tall for an e-reader, the book has another of the same letter.

### Pictures and fonts

| In `public/` | From | Made by, in `scripts/` |
| --- | --- | --- |
| `painted/psalms/`, 170 painted letters | Lewis Psalter, Paris, about 1220 to 1245, 120; Bute Psalter, about 1285, 44; Ruskin Hours, about 1300, 4; two Bibles from Bologna, 1250 to 1290, 2 | `make-psalm-initials.py` |
| `painted/prayers/`, 41 painted letters | Lewis Psalter, 7; manuscripts and cuttings of the 13th to the 15th century at the Getty Museum, 33 (10 of them from the Bute Psalter); French, 1500 to 1525, Free Library of Philadelphia, 1 | `make-prayer-initials.py` |
| `painted/lessons/`, 53 painted letters | Manuscripts and cuttings of the 13th to the 16th century: Getty Museum, 42 (18 of them from the Abbey Bible, Bologna, about 1250 to 1262); Walters Art Museum, 7; Free Library of Philadelphia, 2; National Gallery of Art, Washington, 1; Art Institute of Chicago, 1 | `make-lesson-initials.py` |
| `painted/letters/`, two painted alphabets: `flowers` and `gold` | Alphabet Book, 16th century, perhaps Paris, Walters Art Museum W.200 | `make-painted-letters.py` |
| `engraved-initials/`, 330 engravings | Illustrated Book of Common Prayer, 1843; for the Magnificat, Prayer Book of King Edward VII, 1903 | `make-engraved-initials.py` |
| `assets/fonts/PaintedLetters.*` | Made for this: a square for each letter | `make-painted-letters-font.py` |
| `assets/fonts/ShawWoodcut.*` | Henry Shaw's Alphabets, 1843 | `make-woodcut-font.py` |
| `assets/fonts/JunicodeLombardic.*` | Junicode (SIL Open Font License) | `make-lombardic-font.py` |

Everything but Junicode is out of copyright. The scans of the Alphabet Book may have terms
of their own: the museum's [older page for it](https://www.thedigitalwalters.org/Data/WaltersManuscripts/html/W200/description.html)
says CC BY-SA 3.0. Its newer policy is said to be CC0, which nobody has checked on its own
site, so keep the credit to the museum. The same goes for the lessons' letters from the
Walters: their tooltips name the museum and the license, and a test sees to it.

Each script says at its top where the scans are and how to run it. For the pictures, a JSON file beside the script says
where each letter is in the scan, and one in `src/data/` tells the app about it.

To add or change an engraving:

1. Find the letter in [the scan](https://archive.org/details/illustratedbooko00prot).
   Leaves n12 to n16 list all of them with their subjects. A page of the book is the
   leaf 35 further on: page 439 is n474.
2. On the full-size leaf, `https://archive.org/download/illustratedbooko00prot/page/n474.jpg`,
   measure its box in pixels: top, left, bottom, right. Enter the leaf and the box in
   `scripts/engraved-initials.json`. Where a border or text comes close, `fade` or an
   `outline` keeps it out, and `oval` cuts along a round O; the script explains them.
3. From `app/`, run `python scripts/make-engraved-initials.py public/engraved-initials NAME`
   (needs `pip install pillow`). It prints the size. It keeps files that are there
   already, so delete a picture to make it again.
4. Describe it in `src/data/engravedInitials.json`: the letter, what it opens in the old
   book, the scene, the page and leaf that it links to, and the size. The tooltip, which
   screen readers read too, is made from these. If the scene rises above the letter, `top`
   says how far down the picture the letter starts, from 0 to 1 (0.565 for the
   Magnificat's M). Leave it out below about 0.1.
5. Say which text it opens. A psalm's picture is named by the psalm's number, and that
   of a section of Psalm 119 by the Hebrew letter (`119-beth`; Aleph has the psalm's
   own, `119`). The canticles are listed in `src/helpers/engravedInitials.js`, and the
   prayers in `src/helpers/prayerInitials.js`, by their first words and not by the day.
   `src/helpers/engravedCollects.js` does the same for the collects, and
   `src/helpers/engravedSentences.js` for the opening sentences, graces and blessings,
   both in this style only.
   A psalm that opens with another letter than in 1843 has another text's engraving,
   listed in `OTHER_PSALMS`. A picture that is not a psalm's own needs a name that is not
   a number and doesn't begin with `119-`, since a test counts those.
   The list in `prayerInitials.js` serves both styles: a prayer in it that has no painted letter has one of
   the painted alphabet in that style.
6. Run the tests below, which compare the lists with the pictures.

The painted letters work much the same way. Those of Psalm 119's sections are named by
the Hebrew letter alone (`beth`), and those of the canticles are listed in
`src/helpers/paintedInitials.js`. Those of the prayers are in
`src/helpers/prayerInitials.js`: `PRAYERS` has each prayer's first, and `OTHERS` those that take
turns with it, which may be a lesson's. They come from several books, so
`src/data/prayerInitials.json` gives each its source and link. Each is cut along its
paint, by an outline in `scripts/prayer-initials.json`. Those of the lessons are made in
the same way, with `lesson-initials.json` and `lessonInitials.json`, and
`src/helpers/lessonInitials.js` lists them by the verse where the lesson starts. The lesson
in John 20 has the letter of the Collect for Peace.

Cut round the whole letter: its stem, tail, curls and leaves, and not only the square field
with the scene. Leave out the page's text and its other ornament. A bar that runs on up the
margin may end at a joint. `size` in the script's JSON file is the height of the whole picture
beside a square letter's, so a letter with a long stem has a large one (4 at most; a letter that would need
more is drawn a little smaller). The same goes into `src/data/`:

- `width`, `height` and, for a psalm, `size`.
- `top`, for a prayer's or lesson's letter with a stem that rises above it, as for the
  engravings. A psalm's is found by the script below.

An e-reader can't set text beside a picture of more than half a page. For a letter much taller
than its field, name another in `src/helpers/ebookInitials.js`: whole, of the same letter,
with a scene that suits the text.

Then run `scripts/make-initial-shapes.py`, which finds where the text comes in beside the
stem. Its edge moves only once beside a picture, and not for a short curl: text that follows
every curl looks ragged. On a phone a picture takes up to about half of the width, and in the book view it is never
taller than the page leaves room for.

Look at what a letter shows before using it.

**No letter may show God the Father or the Holy Spirit as a man.** The hand of God, the
dove, the eye of Providence, a cloud or rays of light may stand for them, and Christ may be
shown. About a third of the Lewis Psalter's letters have a face in a cloud above the
person who prays. Its catalog calls it God in one letter and Christ in the next, though
they are painted alike, so none of these is used. In their places stand 50 letters from
manuscripts of the Getty Museum, most of them painted for the same psalm. A few letters
do show Christ beside David, by the catalog and by his cross-shaped halo (39, 69, 76, 91,
95, 99, 102). A test reads the descriptions for this rule, but only your eyes can check the
pictures.

The painted letters of seven psalms are
left out because of how they show Jews; `left_out` in `scripts/psalm-initials.json` gives
each reason. That of Ayin, in Psalm 119, was left out at first too, and then put in.

A letter from the Getty Museum has the number of its page's `image` in the script's JSON
file, an `outline` in pixels of the full-size page, and in `src/data/` its own `source` and
`link`. The museum's record of each page names the scene, and gives the number.

### Where the code is

| File | What it does |
| --- | --- |
| `line.py` and `views/index.py`, in `site/office/api/` | `drop_cap()` flags the line that opens each text of an office and of the Great Litany. The app finds psalms, the Gloria Patri and readings itself, and `Canticle.vue` flags its own text |
| `src/helpers/displayPreferences.js` | Keeps the setting as `dropCaps` (its first name; on or off) and `initialStyle` (`color` for painted, `woodcut` or `black`). The engraved style, stored under its first name, also sets `data-initials` on `<html>`, for the styles |
| `src/components/InitialsSettings.vue` | The setting: a switch, and the three styles with their examples and sources |
| `src/helpers/dropCap.js` | Finds the lines that open a text, and which of them take a woodcut; marks readings, which come as HTML; makes room beside an initial |
| `src/helpers/paintedLetters.js` | Gives a paragraph its letter from the painted alphabet, or a Latin title one among flowers |
| `src/helpers/paintedInitials.js` | Chooses the painted letters for the Latin titles |
| `src/helpers/prayerInitials.js` | Knows the prayers by their first words, and gives them painted letters |
| `src/helpers/lessonInitials.js` | Knows the lessons by their citations, and gives them painted letters. `dropCap.js` sets them before the lesson's HTML |
| `src/helpers/readingInitial.js` | Marks a reading's HTML for the components that draw it, with a letter if its picture can't be loaded |
| `src/helpers/engravedInitials.js` | Chooses the engravings for psalms, canticles and prayers |
| `src/helpers/engravedCollects.js` | Knows the collects by their first words, and names the engravings that suit them |
| `src/helpers/engravedSentences.js` | Does the same for the opening sentences, graces and blessings |
| `src/components/OfficeLines.vue` | Brings these together for the offices, a canticle's page and the Great Litany's book view |
| `src/views/Psalm.vue` | Does the same for a psalm's own page, in `openings` |
| `src/components/PaintedTitle.vue` | Draws a Latin title with its painted letter |
| `src/components/PrayerInitial.vue` | Draws a prayer's painted letter, or an engraving, beside its text |
| `src/helpers/initialPictures.js` | Gives a prayer's painted letter or an engraving its file, size, source and tooltip, for the pages and the e-books |
| `src/helpers/ebook.js` | Chooses and sets the initials of an e-book, in `markInitials` and `appendLines` |
| `src/helpers/ebookPictures.js` | Loads a picture for an e-book |
| `src/styles/book.css` | Sets all the initials |
| `src/components/BookReader.vue` | Keeps a picture on one page with its text in the book view (the last rules of its styles) |

In `OfficeLines.vue`, `shownModules` goes through these steps:

1. In the painted style, `markPaintedTitles` gives each Latin title its picture and marks the
   text that stands beside it.
2. `officeDropCapLines` finds the lines that open a text, and
   `withoutPaintedOpenings` drops those under a painted letter.
3. `officeWoodcutLines` picks the lines for the larger letter: a woodcut, or a painted
   one among flowers. The rest are Lombardic, or gold. In the engraved style all are
   Lombardic.
4. `markPrayerInitials` (painted) or `markEngravedInitials` (engraved) gives a
   line its picture instead, as `initial`. In the painted style a lesson's line of HTML gets
   one too, by the subheading before it.

A further style needs its value in `INITIAL_STYLES`, a choice in
`InitialsSettings.vue`, a helper like `engravedInitials.js` in `markPictures` of
`OfficeLines.vue`, and its folder and book in `initialPictures.js`.

### In e-books

`Ebook.vue` reads the setting once for the whole book. `downloadOffices` loads the
pictures that the offices need, and `buildEpub` puts each in the book once. A picture
that can't be loaded gives way to a letter from the typefaces.

- The pictures are JPEG on white, because Kindle has no transparency.
- The letters of the painted alphabet are small pictures too, not characters
  (`setInitial`). Each stands before its paragraph, not in it, as Kindle has no
  `::first-line` in a paragraph with a picture. The page's `letters` have the file of each, and the book embeds those
  that it uses.
- `PICTURE_EM` is the height of a square picture, and `TALLEST_EM` that of the tallest
  ones, which are smaller than on the pages. `BLACK_INITIALS` makes the typefaces'
  letters black.
- An initial, the headings above it and the lines beside it are in a block that doesn't
  break (`openingBlock`). Otherwise an e-reader moves the letter to the next page and
  leaves its words behind. Safari's engine does so all the same with a picture taller
  than about half a page, so don't raise `TALLEST_EM`. The taller the block, too, the
  more of a page it can leave empty above it. On a very small screen with
  large type it still can, where a prayer's first paragraph nearly fills the page.
- Where an engraving's scene rises above its letter (`top`), `lowerText` pads the text's
  first paragraph, so that it starts level with the letter, as on the pages. The padding is
  in em. A Kindle that doesn't scale the picture with the type (below) lines them up only
  near the default size of type.
- The `<img>` itself floats, with its width on it, never a box around it. The Kindle app
  on Android sets a floated box with a picture in it alone, centered, with the text
  below, though Kindle Previewer shows the text beside it.
  Kindle turns the em width of such a picture into a share of the page, so it doesn't
  grow with the size of the type.
- Kindle moves a float that has a top margin, however small, down a whole line: give it
  padding instead. A floated letter becomes Kindle's own drop cap, three lines deep.
- Kindle sets a versicle as two boxes, the speaker's and the words', and lines up their
  tops when the words wrap. `levelSpeaker` keeps "Officiant" level with a raised initial,
  by a blank as tall in the speaker's box. If you change the size of raised initials,
  change that of `span.level`, and look at versicles of one line and of two.
- With Psalm Argumenta on, each psalm's stands under its Latin title, beside the
  picture if there is one, and in the same `openingBlock` (`argumentumNode`).
- Kindle has no `all-small-caps` and no old-style figures. Titles and citations are small
  capitals in lower case (`text-transform`), with smaller figures (`FIGURES`).
- To check a change, make a book in each style, validate it with EPUBCheck and look at
  it in an e-reader. Kindle Previewer shows what a Kindle does (`kindlepreviewer4
  book.epub --showpreview`). It was checked there and in the engines of Chrome and
  Safari, not in Apple Books.

### What to look out for

- **The server's flags.** Without them only psalms, readings, the Gloria Patri and a
  canticle's own page have initials, and in the painted style an office's canticles. The public API
  did not send them yet on December 26, 2026. To see every initial, run Django from the
  same branch.
- **Off is the default.** With the setting off, the page looks as it would without this
  feature, and no picture or typeface of it is downloaded.
- **Whole words.** The text keeps its first letter, which CSS hides beside a picture:
  the audio player, the office's contents, the book view and screen readers take the
  words from the page. If the picture can't be loaded, that letter shows.
- **The place of the picture.** `book.css` finds the text by its place after the
  picture (`.prayer-initial + span + p`, `div:has(> .prayer-initial) + div`). If you
  change the elements around a line, change these rules too.
- **The top of an engraving.** It stands a little above the first line's capitals, because
  most engravings are faint at their upper edge. On a psalm's own page the first verse has
  a margin above it, which `book.css` repeats for the engraving: change both together.
  Where the scene rises above the letter (`top`), the text starts lower instead, level
  with the letter: `PrayerInitial.vue` puts a `.prayer-initial-drop` of that height
  above it. In an e-book `lowerText` does the same.
  The stem of a painted letter may rise too (`top`, by eye, in `prayerInitials.json`, and for
  the psalms in `initialShapes.json`): beside the heading above, and a prayer's rubric, if
  there are any (`--rise` in `book.css`), or else the text starts lower. A psalm's heading
  leaves more room above it for a long stem.
- **Tails in the margin.** What stands to the left of a painted letter itself, such as
  the tail of the confession's A, hangs in the margin, so that the letter lines up with
  the text. `scripts/make-initial-shapes.py` finds where each letter starts (`edge` in
  `src/data/initialShapes.json`), and has those set by eye in `EDGES`: run it after
  adding or changing a picture. `--hang-room` in `book.css` is how far a tail may hang:
  on a phone the margin is narrow, so a long tail still moves its letter in. In e-books
  nothing hangs.
- **Text under a painted letter.** Beside the scene at a Latin title the text goes on
  below the picture, as beside a prayer's. Don't make the lines blocks that keep to
  their column (`flow-root`): on a phone a long verse then leaves a blank under the
  picture. The picture's margin holds the lines' hanging indent.
- **One paragraph to a line.** Each line of a psalm, canticle or creed is a paragraph.
  The browser keeps the ones below clear of a font's initial (`initial-letter`), but
  their hanging indent pulls the first words back over it. `makeRoomBesideInitials`
  measures and moves them, again whenever the page reflows. Firefox has no
  `initial-letter`; there the letter floats.
- **New pictures, new names.** The web app's service worker answers with the picture that
  it has kept under a name. One replaced under the same name may never reach those who
  have seen the old one, so change its name or its folder's.
- **Sizes.** The height of an engraving or of a prayer's letter is a size in `book.css`
  (6.8em) times its own height divided by 320, the height of a square one. The book view
  reserves room for a picture and the headings above it, so if you change that size,
  change `--letter` and `--tall-letter` in `BookReader.vue` too: a little more than the
  tallest picture up to 1.4 times a square one, and than the tallest of all. The first
  pair is for the painted style, the second for the engraved one. No unit test notices.
- **Safari.** The hidden first letter is 0.1px, not 0, which filled the book view with
  blank pages. A quotation mark before an initial is drawn after the text, because
  one placed before it hid the first letter from Safari during audio.
- **The painted alphabet.** Its letters are backgrounds of `::first-letter`, set in a
  typeface of transparent squares. An empty glyph would not do: Chrome and Firefox
  measure the ink. The letter floats in every browser, since with `initial-letter`
  Chrome sets some second lines over it, depending on their words. The Lombardic capitals
  still have that fault, in Chrome, in the later paragraphs of a reading.
- **The letters that the Alphabet Book lacks.** J is its I and V its U, as scribes wrote
  them, and W is its round M upside down.
- **iOS 15.** The app still runs there, and one regular expression with a lookbehind
  would keep all of it from opening.
- **Chant.** Sung verses on a psalm's page have no initial, as their numbers are
  buttons.

### Checking a change

From `app/`, and from `site/` for the server's flags:

```bash
npx vitest run DropCap PaintedTitle PsalmSections PrayerInitial LessonInitials EngravedInitials displayPreferences Ebook
python manage.py test office.test_drop_caps
```

These tests see no layout. Look at the page and the book view too, at a phone's and a
desktop's width, in Chrome, Firefox and Safari, on the light, sepia and dark themes.
Worth a look each time:

- Psalm 117, the shortest, and Psalms 120 to 134, whose letters come close together:
  with the 30-day psalter, the psalms of the 27th and the morning of the 28th.
- The tall letters: Psalm 6, the Magnificat, and painted the Creed and the confession.
- Psalm 119, for its sections, and Psalm 129, which opens with a quotation mark.
- The Great Litany in an office or in its book view, whose second petition starts close
  under its letter.

### Not done yet

- Most readings have no pictures, and none in the engraved style. In the painted one those
  that begin "When" have none, as no fitting W was found. The collects have none in the painted
  style. The book of 1843 has letters for more Epistles and Gospels than are cut so far.
- In the engraved style, a few collects of the year still have a Lombardic capital (the Easter Vigil's,
  the sixth and eighth Sundays of Epiphany), and so do the national days and most of the
  occasional prayers. So do four opening sentences, as the book has no letter that suits
  them: "Honor the Lord", "Fear not", and in contemporary English "For I acknowledge"
  and "For Christ has entered".
- The Great Litany's own page has no initials, though its book view has: `Litany.vue`
  draws the page's lines without `OfficeLines.vue`.
- Without a scene, and so with a letter among flowers, are Psalms 10, 100 and 115, which have none in the
  manuscript, the seven left out, and Pascha nostrum, Phos hilaron and Gloria in
  excelsis.
- The Lewis Psalter's letters are cut as boxes for the psalms, and most keep slivers of
  parchment at their edges, which show on the dark theme. Outlines, as the prayers' letters have,
  would remove them.
- The scene of the Grace's letter, a saint speaking with a king, suits it least.
- In the book view on a phone held sideways, the page is too short for a prayer's heading,
  rubric and letter together, so the heading can stand on the page before.
- On the web, offices saved for offline use don't bring their pictures: the service
  worker keeps only the last 80 files that it fetched. The iOS and Android apps carry
  all the pictures, 20 MB.
- Some of the server's texts have `hangingIdent` for `hangingIndent` (the Benedictus,
  the evening hymn, the Supplication, the traditional Venite, a line of the traditional
  Te Deum), so their long lines don't hang, with initials or without.
- The scene of Psalm 36 is described in the old book's words, "An Arab robber". A
  neutral description would be better.
- `book.css` still has rules from an earlier form of this feature, for `.collect__text`
  and for images at the start of a paragraph (`> img:first-child`). Nothing in the app
  seems to match them now.
- The engravings were checked in Safari's engine, not on an iPhone, and not with a
  screen reader.

## Store listings and release

`store/` holds everything for the App Store and Google Play: listing text
(`store/metadata/`, laid out for fastlane `deliver` and `supply`), framed
screenshots for every required size, icons, the Play feature graphic, and the
scripts that build them from real simulator captures. `store/RELEASE_GUIDE.md`
walks through a release step by step.

## Email updates

`EmailSignup.vue` posts the address to Django's `/api/v1/email_signup` endpoint.
The backend subscribes the address using the Python Mailchimp Marketing client
and server-side configuration. No browser Mailchimp subscription package is required.

## Firebase Analytics for Capacitor

Native iOS and Android builds use [`@capacitor-firebase/analytics`](https://www.npmjs.com/package/@capacitor-firebase/analytics) to send Firebase Analytics events. Web builds continue to use `vue-gtag`.

### Setup

1. Install the plugin and its peer dependency:
   ```bash
   npm install @capacitor-firebase/analytics firebase@13.0.0
   ```
2. Add your Firebase configuration files:
   - `android/app/google-services.json`
   - `ios/App/App/GoogleService-Info.plist`

   > The provided `GoogleService-Info.plist` sets `IS_ANALYTICS_ENABLED` to `false`. This is the value supplied by Firebase and does not prevent Analytics from working.

3. For iOS projects using CocoaPods, ensure the following line is present in `ios/App/Podfile`:
   ```ruby
   pod 'CapacitorFirebaseAnalytics/Analytics', :path => '../../node_modules/@capacitor-firebase/analytics'
   ```
4. After installation, run Capacitor sync to copy native assets:
   ```bash
   npx cap sync
   ```

All route changes in the native apps automatically log detailed `screen_view` events and print success or error messages to the console for debugging.

## Signing in to sync settings

On the web and in the Android app, readers can sign in with Google so their settings and My intercessions follow them to
other devices (`src/helpers/account.js`). It needs a Firebase project; without one, the app doesn't offer it. The free
Spark plan is enough, and needs no card.

1. In the [Firebase console](https://console.firebase.google.com/), create a project and add a web app to it.
2. Authentication > Sign-in method: enable Google, and nothing else.
3. Authentication > Settings > Authorized domains: add the site's domain.
4. Firestore Database: create the `(default)` database in production mode, then paste `firestore.rules` into Rules
   and publish it. Without these rules nothing can be read or saved.
5. Build with the web app's values, which are public: they ship in the bundle, and the rules protect the data.
   ```
   VITE_FIREBASE_API_KEY=
   VITE_FIREBASE_AUTH_DOMAIN=
   VITE_FIREBASE_PROJECT_ID=
   ```
6. For the Android app, add an Android app to the project (Project settings > Your apps) with its application ID and
   the SHA-1 of the certificate that signs it (for Google Play, both the app signing key and the upload key). Nothing
   needs to be downloaded. Build with the web client ID, from Authentication > Sign-in method > Google >
   Web SDK configuration, as `VITE_FIREBASE_GOOGLE_CLIENT_ID`; without it the app doesn't offer sign-in.

A new setting syncs once its storage key is in `SYNCED_KEYS` (`src/helpers/syncedSettings.js`); the API's settings
all do. My intercessions sync item by item (`src/helpers/syncedIntercessions.js`). Android shows its own Google
sign-in window (`GoogleSignInPlugin.kt`), because Google blocks its page in web views. The iPhone app has no such plugin yet, so it
doesn't offer sign-in.

### Customize configuration
See [Vite configuration](https://vite.dev/config/).

## Optional Office chant

Open **Chant** on an office or canticle page. Press **Officiant**, **People** or both to choose whose parts have notation. Psalms, canticles and other texts said together have it with either. The words of a part without notation stay visible. With neither pressed, the default, the normal reader is shown. The existing Psalter switch, recordings and book pointing are independent. Tap a staff to play or stop it. Playback pitch does not change the notation.

The components in `src/chant/` derive notation and playback cues from copies of the lines already delivered to the reader. The first pitch is prolonged. Bold indicates a change, italic indicates a slur, and a dotted underline marks an optional passing note. Pitch, role, tone selection and highlighting are local preferences. The synthetic voice is a pronunciation aid. Please check stress and proper names by ear.

### Music sources and editorial choices

| Setting | Source and treatment |
| --- | --- |
| Venite, Jubilate, Magnificat, Nunc dimittis | Melodic reductions after The Hymnal 1916, [C6 Goodson](https://hymnary.org/hymn/EH1916/C6), [C26 Champneys](https://hymnary.org/hymn/EH1916/C26), [C30 Elvey](https://hymnary.org/hymn/EH1916/C30) and [C54 anonymous](https://hymnary.org/hymn/EH1916/C54). Goodson retains the two repeated cadence notes. |
| Te Deum, Benedictus, Benedictus es, Pascha nostrum, Deus misereatur | Default historical settings, with the Gregorian tone kept as the plainsong alternative. Soprano lines read from the hymnal page scans and compared note by note (see below). |
| Phos hilaron | Opening phrases adapted from John Stainer’s [Sebaste, Methodist Hymn and Tune Book 1917, no. 241](https://hymnary.org/hymn/MHTB1917/241), fitted to prose. |
| Suffrages | The petition and response after [Merbecke, The Book of Common Prayer Noted, Matins, 1550](https://justus.anglican.org/resources/bcp/Merbecke/Merbecke_Matins5.htm), at the printed pitch, C–A–B. |
| Gregorian psalms and canticle alternatives | Simplified cadences after the eight traditional models in [the upstream tone table](../site/psalter/chant/tones.py) (`_TONE_SOURCES`). The opening intonation is omitted. The first psalm number selects a repeating eight-tone cycle unless overridden. The canticle assignments in `repertoire.js` are editorial. |
| Simple psalms, calls, responses, Kyrie, dismissal and other short prayers | Editorial unison, stepwise and cadential formulas in `player.js`. The simple psalm tone recites on F and ends on G then D. See below for the historical settings. |

#### Historical chant evidence

Each melody below was read from the soprano line of the page scan and compared with the formula in `repertoire.js`, including repeated notes and both halves. `repertoire.js` keeps each formula in its printed key, and `music.test.js` pins the printed pitches and key signatures. With the "Common reciting note" setting on (the default), every canticle and psalm tone is moved by whole scale steps so its first recitation falls on C, the pitch of the monotone, practice and centred Hopkins responses. Each keeps its shape and is shown in the key that puts that recitation on C. A chant that would then climb above the F at the top of the staff (Goodson's Venite and the anonymous Nunc dimittis) recites on middle C instead. With the setting off, each chant is shown and sung in its printed key. The setting does not move the preces, responses or collects, which follow their own settings. Composer dates are from Hymnary.org. Only the melody is used. Harmonies, pointing and engraving from these books are not reproduced.

| Key | Canticle | Source | Composer | Result |
| --- | --- | --- | --- | --- |
| `venite` | Venite | [Hymnal 1940, 609](https://hymnary.org/hymn/HPEC1940/609), p. 705; [Hymnal 1916, C6](https://hymnary.org/hymn/EH1916/C6) | Richard Goodson (1655–1718) | Exact match, C major. Both Cs in the second cadence kept. |
| `te` | Te Deum | [Hymnal 1940, 613A](https://hymnary.org/hymn/HPEC1940/613), p. 708 | Edwin George Monk (1819–1900) | Exact match, B-flat major. No. 651 prints this contour in C. |
| `ben` | Benedictus | [Hymnal 1940, 640](https://hymnary.org/hymn/HPEC1940/640), p. 717 | Vincent Novello (1781–1861) | Exact match, A-flat major. |
| `turton` | Benedictus es, Domine | [Hymnal 1940, 623](https://hymnary.org/hymn/HPEC1940/623), p. 712 | Thomas Turton (1780–1864) | Exact match, G major. |
| `humphreys` | Pascha nostrum | [Hymnal 1916, C65](https://hymnary.org/hymn/EH1916/C65), p. 762 | Pelham Humfrey (1647–1674) | Exact match, C major. |
| `jones` | Deus misereatur | [Hymnal 1916, C58](https://hymnary.org/hymn/EH1916/C58), p. 758 | John Jones (1728–1796) | Exact match, D major. The fall from D to F-sharp in the second half is printed. |
| `champneys` | Jubilate | [Hymnal 1916, C26](https://hymnary.org/hymn/EH1916/C26), p. 742 | Francis H. Champneys (1848–1930) | Exact match, G major. Hymnary’s incipit index lists 3-1-2-4-5; the scan shows 3-1-4-2-5. Published in 1916. |
| `mag` | Magnificat | [Hymnal 1916, C30](https://hymnary.org/hymn/EH1916/C30) | Stephen Elvey (1805–1860) | Incipit match; scan not re-read in this pass. |
| `nunc` | Nunc dimittis | [Hymnal 1916, C54](https://hymnary.org/hymn/EH1916/C54) | Anonymous | Incipit match; published in 1916. |
| `phos` | Phos hilaron | Sebaste, 1875 | John Stainer (1840–1901) | Adapted opening; tune published in 1875. |

Still under research, using the plainsong tone meanwhile: 1916 C14 (Te Deum), C18 (Benedicite, Tone IV.4 with a cantor part), C24 (Benedictus) and C44 (Cantate Domino), which are harmonized plainsong settings rather than single Anglican chants; the 1940 alternates (Brown 643, Monk 651, Corfe 667, Aldrich 675, Goss 660 and 680); the Old Scottish Chant for the Gloria, which needs a printing earlier than Hymnal 1982 S204; and the Easter acclamations and dismissal call. See the separate evidence for the Preces below.

These are unison adaptations with new pointing and original SVG paths. No modern hymnal pages, harmonizations, font files, sampled instruments or voice models are distributed by this feature. The 2019 text remains subject to [ACNA and Anglican House permissions](https://anglicanhousepublishers.org/permissions/). Confirm coverage for sung output before release.

Organ partials and a formant voice are synthesized locally with Web Audio. Organ is the default; the on-device voice is opt-in. The fork’s `phones.json` contains phonetic output for individual words generated with the eSpeak phonemizer via Piper, with editorial substitutions. No eSpeak runtime is bundled. `syllables.txt` is a list of divided words from the fork, and `endings.json` contains editorial cues. The divisions were regenerated with the vowel rule in [the upstream dictionary](../site/psalter/chant/dictionary.py) using phonetic vowel counts. The editor’s overrides in `music.js` take precedence.

### Choosing what to sing

Open **Chant → Music → What to chant**. Choose **All off** and check the parts you want. Expand **Canticles** to select individual songs. The app keeps the text and your saved melodies. With **Officiant** and **People** both pressed, the calls and the responses have music. With one, the other part keeps its words. Standalone Amens have their own switch.

**Preces and responses** selects melodies separately. The Hopkins option follows the printed changes of pitch. The centred version is a transposition. Set playback to **As written** to hear the displayed key. The synthesized voice may use a lower octave. The plainsong adaptations use practical reciting pitches.

### Source checks for the short prayers

* **Kyrie.** The upper part in Concordia’s [Evangelical Lutheran Hymn Book with Tunes, 1912, p. 20](https://hymnary.org/page/fetch/ELHB1912/20/high) matches all 21 pitches. B A G G G F♯ G, then B C B A G A B, then the opening again. The default now uses that G setting. The rhythm and underlay are simplified. See also [The Lutheran Hymnal, 1941, p. 44](https://hymnary.org/page/fetch/LH1941/44/high).
* **Dismissal.** [1912, p. 21](https://hymnary.org/page/fetch/ELHB1912/21/high) gives G E D C for “Thanks be to God.” Compare [1941, p. 45](https://hymnary.org/page/fetch/LH1941/45/high). Only the reply is sourced to these pages. The 1912 page gives words alone for the minister’s call and the Grace, and music for the congregation’s Amen. The project’s A F A call, recited Easter Alleluias and G B A G Grace remain editorial. The [1982 Easter conclusion, S55](https://s3.amazonaws.com/mychurchwebsite/c6357/hymnal-1982.pdf#page=50) has a different, more elaborate cadence.
* **Collects.** The [2019 Altar Book, printed p. 188](https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-ALTAR-BOOK-PDF-for-Seminarians.pdf#page=200) illustrates the traditional metrum and flex. See also [Common Tones for the Sung Mass](https://media.churchmusicassociation.org/pdf/sungmass.pdf#page=2). This reduction recites on B♭, moves through A G B♭ at the end of the address, drops from B♭ to A at the petition and returns to the reciting note for the conclusion. An additional metrum can occur before the final doxology. The default collect Amen follows the recitation. The app estimates phrasing from punctuation, common endings and its syllable dictionary. Short or unusual texts may need a singer’s adjustment. Repeated syllables at one pitch share a note. The flex moves from B♭ to A without an extra B♭ note. The previous simple rise and a monotone remain available.

### Preces and responses

Open **Music → Preces and responses** to choose settings independently of the canticle collection. Choices stay in this browser. Reset responses restores the original office settings. The two editions of the app have different defaults. The following source notes describe the selectable alternatives.

| Part | Evidence and treatment |
| --- | --- |
| Opening Preces | Edward J. Hopkins, [The Temple Church Choral Service Book, second edition, ferial responses, pp. 43–44](https://static1.squarespace.com/static/5b11858da2772cf01402ee6e/t/5bede0f94fa51a364a12b788/1542316307618/Hopkins-TempleChurch-1869-2ndEd.pdf#page=58), preface dated Christmas 1869. The minister and upper part reduce to C / C D D C, with the first exchange on middle C as printed (the minister an octave lower), then E G A G / G A G G, G / G F♯ G G · F♯ G, G A / G E D. Repeated recitation pitches are compressed. The final two syllables of the older “prais-ed” share a pitch and become one in “praised.” The C option raises the first exchange an octave and exchanges 2–4 a fourth, so all four recite on the C above middle C. This accounts for the pitch contours of all four opening exchanges on the original Pages site. It does not establish a particular Canadian edition as their immediate source. |
| Salutation and invitation | [Hopkins, p. 45](https://static1.squarespace.com/static/5b11858da2772cf01402ee6e/t/5bede0f94fa51a364a12b788/1542316307618/Hopkins-TempleChurch-1869-2ndEd.pdf#page=60) recites on G. John Merbecke, [The Book of Common Prayer Noted, Mattins, 1550](https://justus.anglican.org/resources/bcp/Merbecke/Merbecke_Matins5.htm), [first leaf of the exchange](https://justus.anglican.org/resources/bcp/Merbecke/Merbecke_Mattins22.gif) and [continuation](https://justus.anglican.org/resources/bcp/Merbecke/Merbecke_Mattins23.gif), starts both lines A to C and recites the invitation on C. |
| Kyrie | [Merbecke, Mattins, leaf 19 of the online sequence](https://justus.anglican.org/resources/bcp/Merbecke/Merbecke_Mattins19.gif). Outer petitions descend from C to A and finish on B. The middle stays on C. The opening “O” is omitted for the seven syllables of the 2019 text. This is a separate setting from the earlier Kyrie. |
| Suffrages | [Hopkins, p. 46](https://static1.squarespace.com/static/5b11858da2772cf01402ee6e/t/5bede0f94fa51a364a12b788/1542316307618/Hopkins-TempleChurch-1869-2ndEd.pdf#page=61), first petition and answer. G E F♯ / G E becomes C A B / C A when centred on C. The reciting block includes repeated pitches. On p. 47, “inheritance” drops on “ri” and holds through “tance.” Reusing this pair for other petitions in both sets is editorial. The default uses Merbecke’s C A B cadence on both sides. |
| Amen | [Hopkins, p. 47](https://static1.squarespace.com/static/5b11858da2772cf01402ee6e/t/5bede0f94fa51a364a12b788/1542316307618/Hopkins-TempleChurch-1869-2ndEd.pdf#page=62), F♯ G after the collects, transposed to B C in the C option. [Merbecke, end of Mattins](https://justus.anglican.org/resources/bcp/Merbecke/Merbecke_Mattins24.gif), C C in the simplified reduction. Applies to standalone responses. |

These are melody reductions with fresh 2019 pointing. Octave placement is for a single voice. The monotone option is an editorial recitation on C. The short Midday and Compline versicle remains an independent adaptation.

### Testing

From `app/`, run `npm run test:unit -- --run`. For the additional text coverage tests, save the API responses from `/api/v1/canticles` and `/api/v1/psalms` outside the checkout, and the four daily offices of a day (`/api/v1/office/morning_prayer/2026-6-10` and so on, outside Eastertide) in a folder as `morning_prayer`, `midday_prayer`, `evening_prayer` and `compline`, and run

```sh
CANTICLE_FIXTURE=/path/to/canticles.json PSALMS=/path/to/psalms.json OFFICE_DIR=/path/to/offices npm run test:unit -- --run src/chant
```

Check both roles, stop and replay, changing pitch, and narrow screens. The automated tests check the alignment structure. Musical stress and pronunciation still need human review.
