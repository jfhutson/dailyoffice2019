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
