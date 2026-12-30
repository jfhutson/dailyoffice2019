# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Read `AGENTS.md` first: it holds the project's coding standards (Vue design system, tokens, UI kit, offline rules,
Django conventions) and the rule to run `pre-commit run` on staged files before every commit. This file does not
repeat it.

## Purpose of this repository

This is a fork, `jfhutson/dailyoffice2019` (remote `origin`), of the open source project `blocher/dailyoffice2019`
("upstream"), which runs https://www.dailyoffice2019.com. The fork exists to develop enhancements, try them on a test
site, and offer them upstream as pull requests. It is not a separate product. So:

- Write every feature so the upstream maintainer can review and merge it: one feature per branch, a small diff, upstream's
  conventions (`AGENTS.md`), tests included, no unrelated refactoring or reformatting.
- Keep fork-only material (this file, test-site code, local tooling, Pages deployment) out of upstream pull requests.
- Production belongs to upstream. Never run `make deploy*` or `deploy/` scripts from this fork, or add automation that does.
- Where `AGENTS.md` or README.md describes branches and deployment, it describes upstream; this section governs the fork.

### Branches

- **Feature branches** (e.g. `intercessions`, `sign-of-the-cross`): start from upstream's `master`, never from `test-site`:
  `git fetch upstream`, then `git switch --no-track -c <name> upstream/master`. (`upstream` is the remote
  `https://github.com/blocher/dailyoffice2019.git`; add it with `git remote add` in a new clone.)
  If a feature needs another unmerged one, branch from that and say so in the pull request.
- **`test-site`**: all features merged together for trying out, plus test-only code. Merge feature branches into it with
  `--no-ff`; never merge it into a feature branch. Fix a feature on its own branch, then merge again. This file is
  tracked only here, so a feature branch or worktree does not have it.
- **`master`** (fork): an exact copy of upstream's `master`. Never commit or merge features into it; update it with
  `git push origin upstream/master:master`.
- **`gh-pages`**: built output only. Never edit it by hand, force-push it or branch from it.
- **`upstream-backlog`**: the list of finished work that waits to be sent upstream (see "Adding a change to the test
  site and the backlog"). It shares no history with the other branches, so never merge it with one.

### Upstream pull requests

- Before opening one, read the whole diff against upstream (`git diff upstream/master...HEAD`). It must
  not contain `CLAUDE.md`, `TEST SITE ONLY` code or commits from other features.
- Open it with `gh pr create -R blocher/dailyoffice2019 --base master --head jfhutson:<branch>`, only when the user asks.
- See what is already open with `gh pr list -R blocher/dailyoffice2019 --author jfhutson`. Pushing to one of those
  branches changes the pull request at once.

### Test site

- https://jfhutson.github.io/dailyoffice2019/ is served by GitHub Pages from `gh-pages`. Every push to `test-site` runs
  `.github/workflows/deploy-github-pages.yml`, which runs the unit and browser tests (with EPUBCheck), builds the app
  and publishes it, replacing the whole site. Do not publish manual builds. Follow a run with `gh run list -R jfhutson/dailyoffice2019`.
- The workflow sets `VITE_BASE_PATH=/dailyoffice2019/` and `VITE_SERVICE_WORKER=false`. To reproduce its build in Git
  Bash, also set `MSYS_NO_PATHCONV=1`, or the base path is rewritten into a Windows path.
- The test site uses the production API, which runs upstream code, so features that need new server data are imitated
  in front-end code marked `TEST SITE ONLY` (e.g. `app/src/helpers/lectionary1979Fallback.js`,
  `saintPicturesFallback.js`). Each switches itself off once the API sends the real field.

### Adding a change to the test site and the backlog

"Add it to the test site and the backlog" means these steps. It does not mean opening a pull request.

1. **Finish the feature on its own branch**, started from `master`, with its tests, and push it. In a cloud session that
   is the session's `claude/...` branch.
2. **Merge it into `test-site`**, in a separate worktree (`git worktree add`): fetch, start from `origin/test-site`, then
   `git merge --no-ff <branch>`. The subject says what a reader will see: "Merge branch '<branch>' into test-site: the
   contents button". Where a conflict joins two features, keep both. If the merge shows a fault in the feature, correct
   it on the feature's branch and merge again; only joins and `TEST SITE ONLY` code belong on `test-site` itself.
3. **Test the merged code**, not only the feature branch: `npm ci` in the worktree, the unit tests, the browser tests, and
   a look at the page at phone, tablet and desktop widths. A failed test in the workflow stops the publishing.
4. **Push `test-site`**, never with force. Several sessions push to it, so if the push is refused, fetch, merge
   `origin/test-site` and test again. Then follow the workflow until it, and the Pages run on `gh-pages` after it, have
   succeeded. A newer push cancels a run that is still going; the newer run publishes both changes.
5. **Add it to the backlog**: `README.md` on `upstream-backlog`, also in a worktree, on the day the branch is pushed.
   - A new feature gets a row in the section it belongs to (corrections, settings, and so on), with a link to
     `compare/master...<branch>`. Mark a `claude/...` branch "(not a feature branch yet)".
   - A change to a feature that is already listed belongs in that feature's branch and row. If it is only on the test
     site so far, note it under "Not yet in a feature branch" in section 8.
   - Fill in every column: what it does for the reader, what it needs first, whether the test site has it, and its
     state, including what was not checked. Find overlaps with the open pull requests and the other `feature/`
     branches by trying the merges: `git merge-tree --write-tree --name-only origin/<other> <branch>`.
   - The page explains its columns at the top, and how to keep the list at the end. Commit as "Backlog: <what>".

Ideas and bugs that are not finished work go in the fork's issues, not in the backlog.

### Initials

The setting Initials (the large letters that open psalms, canticles, readings and prayers) is documented under
"Initials" in `app/README.md`: what opens with what, how to add pictures, the code, the traps, and what is not done.
For the fork:

- **No initial may show God the Father or the Holy Spirit as a man** (decided 2026-12-26). Signs such as the hand of
  God, the dove or the eye of Providence are fine, and so is Christ. Look at the picture itself, not only its title.
- **Continue on `engraved-initials`**, then merge it into `ebook-initials`, and that into `test-site`. It adds black and
  white, the prayers' painted letters, the painted alphabet with the three styles (painted, woodcuts, black and white),
  and that documentation to `prayer-initials`. That branch gave the prayers Owen Jones's printed letters, which
  the painted ones replaced, and builds on `drop-caps` (the typefaces, the psalms' painted letters, the server's flags;
  upstream pull request #346).
- Two more branches, both on the test site, start from earlier commits of `drop-caps`. `initials-beside-text` sets text
  beside the painted letters in the book view, and corrects two faults that `engraved-initials` still has: with the
  device's "reduce motion" setting, lines beside a woodcut or Lombardic letter stand too far right, and the book view
  can leave out its last pages. `ebook-initials`, on `ebook` and
  `engraved-initials`, gives e-books the same initials as the pages, by the setting ("In e-books" in `app/README.md`).
- E-books on `test-site` also have the sign of the cross. Where one comes before a word that a picture opens, it is moved
  out of the text and stands before the picture (`markOpening` in `ebook.js`). That join is only there.
- `test-site` shows every initial against the production API, because `app/src/helpers/dropCapFallback.js` (test-only
  code) guesses the server's flags. The feature branches need a local Django server for that.
- Only `test-site` joins the initials with other features. If a merge conflicts there, keep the join. These merges show
  how each was made: 581970c9e (the sign of the cross, in `PrayerInitial.vue` and `helpers/signOfTheCross.js`),
  f443f082e (e-books, in `helpers/ebook.js`), df72429ef (the argumenta, in `PaintedTitle.vue`) and 6636c754c (chant, in
  `OfficeLines.vue`). The cross before a picture stands halfway down a square letter (`.prayer-initial-cross` in
  `book.css`), so if you change the size of the letters, change that too. In an e-book a letter of the painted alphabet
  after a cross is raised, as a Lombardic capital is (`setInitial` in `ebook.js`).
- The browser tests are `dropCap`, `paintedLetter`, `prayerInitial` and `engravedInitial` in `app/tests/playwright/`.

## Approach
- Read existing files before writing. Don't re-read unless changed.
- Thorough in reasoning, concise in output.
- Skip files over 100KB unless required.
- No sycophantic openers or closing fluff.
- No emojis or em-dashes.
- Do not guess APIs, versions, flags, commit SHAs, or package names. Verify by reading code or docs before asserting.

## Commands

Frontend (run from `app/`; Node version in `app/.nvmrc`):

- `npm ci`, then `npm run dev` (Vite, port 5176). `VITE_API_URL` picks the API: `.env.development` points at a local
  Django server on `https://127.0.0.1:8006/`, `.env.production` at `https://api.dailyoffice2019.com/`. Override it on
  the command line to test against either. `.env.development` also sets `VITE_FETCH_AUDIO_ON=false`; set it to `true`
  and restart Vite to work on audio.
- `npm run build`, `npm run lint`, `npm run typecheck`
- Unit tests: `npx vitest run` (all), `npx vitest run tests/unit/saintPortrait.spec.js` (one file),
  `npx vitest run -t "name of test"` (by name). Tests live in `app/tests/unit/` and use jsdom.
- Browser tests: `npm run test:playwright` (Playwright, Chromium only, `app/tests/playwright/`; first run
  `npx playwright install chromium`). It starts its own Vite on port 5186 and imitates the API (`api.js` there), so it
  needs no Django server or connection.
- `npm run test:config` checks `capacitor.config.ts`.

Choosing a test:

- Default to Vitest. Use Playwright only for what jsdom cannot show (canvas, fonts, layout, real downloads), and keep
  those tests few. While working, run only the spec files you touched; run each full suite once before committing.
- Playwright is fork-only: upstream's E2E tool is Cypress (`npm run test:e2e`), whose only spec is a placeholder. Do not
  add Cypress tests, and keep Playwright files and its dependency out of upstream pull requests; cover features there
  with Vitest.
- E-books: test content and packaging in Vitest (`Ebook*.spec.js`, `ebook*.spec.js`), by unzipping the result of
  `buildEpub`. `app/tests/playwright/ebook.spec.js` makes and downloads one whole book and validates it with EPUBCheck.
  Locally that needs Java and EPUBCheck 5.4.0, unzipped so that `epubcheck-5.4.0/epubcheck-5.4.0/epubcheck.jar` exists
  in the repository root (git-ignored), or `EPUBCHECK_JAR`; without it the validation is skipped. CI always runs it.
  When a feature adds markup, fonts or pictures to the book, add an example to `api.js` so they are validated. How a
  Kindle shows the book still needs a look by eye.

Backend (run from `site/`, virtualenv in `site/env`, settings from `site/website/.env`, copied from
`site/website/.env.example`):

- `python manage.py runsslserver 127.0.0.1:8006` (HTTPS, as the app expects) or `runserver` for plain HTTP.
- `python manage.py test` (all), `python manage.py test churchcal` (one app),
  `python manage.py test churchcal.test_saint_images.PicturesTests` (one class; append `.test_name` for one test).
  Tests sit beside the code as `test_*.py` / `tests.py` and need PostgreSQL (Django creates `test_dailyoffice`).
- `python manage.py check`, `python manage.py migrate`, `python manage.py clear_office_cache`
- Formatting: black with `--line-length=119 --target-version=py313` (pre-commit runs it on `site/`; ESLint with
  `--fix` runs on `app/src/`).

Local database: the README's setup loads `site/dailyoffice_2024_01_30.sql.zip` (a TablePlus dump from January 2024).
That dump has no indexes and leaves every ID sequence at 1, so reset the sequences to `max(id)` after loading, then
run `migrate --fake-initial` (some tables exist without their migration rows). Data added since 2024 is missing.

Production deployment is the upstream maintainer's job (`make deploy`, see "Deploying" in README.md). Cloudflare Pages
serves the frontend; the API deploys over SSH via `deploy/server.sh`.
The root Makefile's `build`/`clean` targets (`distill-local`, static export) are retired, and so are the matching parts
of `.github/copilot-instructions.md` (static generation, `/static_export/`, "never cancel" build times); don't run them.

## Architecture

Two independent halves talk only over the JSON API: a Vue 3 + Vite + Vuex SPA in `app/` (also wrapped by Capacitor for
iOS/Android) and a Django + DRF + PostgreSQL API in `site/`. The backend no longer renders the prayer pages; its HTML
is limited to the admin, editors, API docs, and the standalone patrons and Bible-study pages.

Backend apps that matter most:

- `website/`: settings (`settings.py`, all configured through django-environ), URL roots. API routes are in
  `website/api_urls.py` (`/api/v1/office/<office>/<date>`, `/api/v1/calendar/<date>`, `/api/v1/commemorations/<uuid>`, ...).
- `churchcal/`: builds the liturgical calendar. `calculations.py` (`ChurchYear`, `get_calendar_date`) computes each
  day's commemorations from `Commemoration` subclasses (sanctorale, temporale, ferial) for one of two calendars in
  the database (ACNA BCP 2019, TEC BCP 1979/LFF 2006). Transfers, eves and renamings are made with
  `BaseModel.copy()` (`base_models.py`), which returns an unsaved copy with `pk=None` and the original id in `original_pk`. Code that
  looks up related rows for a commemoration must fall back to `original_pk` (as `calendar_feeds.py` and
  `CommemorationSerializer.get_images` do). `churchcal/api/serializer.py` (`DaySerializer`, `CommemorationSerializer`)
  shapes the calendar data the app receives.
- `office/`: assembles each office. `office/api/views/index.py` is the core: an `Office` is a sequence of `Module`
  subclasses (confession, invitatory, psalms, readings, canticles, collects, ...), each emitting a list of `Line`
  dicts (`office/api/line.py`) with a `line_type` that the app renders and that drives audio generation. Reader
  settings arrive as query parameters and select options inside the modules. Office responses are cached for
  `OFFICE_API_CACHE_SECONDS` (60 s; local memory cache when `DEBUG`, memcached otherwise).
- `psalter/`, `bible/`: psalm and scripture text. `podcasts/`, `patrons/`, `analytics/` are self-contained features.

Frontend: views in `app/src/views/` call the API through the axios adapter in `app/src/offline/` (which also stores
responses for offline use; build URLs with `src/offline/urls.js`). The office header (`components/CalendarCard.vue`)
and commemoration list (`components/Commemoration.vue`) render the `calendar_day` part of each office response.

## Running the backend on Windows

The server code assumes Linux. Known gaps: `fcntl` is imported for audio-build file locks (a no-op stand-in module
in the virtualenv's `site-packages` is enough for local work), `uvloop` from `requirements.txt` does not install, and
glibc-only `strftime` codes such as `%-d` fail with "Invalid format string", so build such strings from the date's
fields. A few churchcal tests fail on Windows only, because a served file is still open when the temp folder is removed.
