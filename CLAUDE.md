# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Read `AGENTS.md` first: it holds the project's coding standards (Vue design system, tokens, UI kit, offline rules,
Django conventions) and the rule to run `pre-commit run` on staged files before every commit. This file does not
repeat it.

## Commands

Frontend (run from `app/`; Node version in `app/.nvmrc`):

- `npm ci`, then `npm run dev` (Vite, port 5176). `VITE_API_URL` picks the API: `.env.development` points at a local
  Django server on `https://127.0.0.1:8006/`, `.env.production` at `https://api.dailyoffice2019.com/`. Override it on
  the command line to test against either. `.env.development` also sets `VITE_FETCH_AUDIO_ON=false`; set it to `true`
  and restart Vite to work on audio.
- `npm run build`, `npm run lint`, `npm run typecheck`
- Unit tests: `npx vitest run` (all), `npx vitest run tests/unit/saintPortrait.spec.js` (one file),
  `npx vitest run -t "name of test"` (by name). Tests live in `app/tests/unit/` and use jsdom.
- E2E: `npm run test:e2e` (Cypress, `app/tests/e2e/`). `npm run test:config` checks `capacitor.config.ts`.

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

Deploying upstream: `make deploy` / `make deploy-api` / `make deploy-web` from a commit already on `origin/master`
(see "Deploying" in README.md). Cloudflare Pages serves the frontend; the API deploys over SSH via `deploy/server.sh`.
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

## This fork (jfhutson/dailyoffice2019)

- `test-site` collects work for the test site at https://jfhutson.github.io/dailyoffice2019/, served by GitHub
  Pages from the `gh-pages` branch (a built `app/dist`, committed on top; never force-push). Build it with
  `--base /dailyoffice2019/` and `VITE_SERVICE_WORKER=false`, then copy `index.html` to `404.html` and add `.nojekyll`.
  In Git Bash set `MSYS_NO_PATHCONV=1`, or the base path is rewritten into a Windows path.
- The test site uses the production API, which runs upstream code, so features that need new server data are
  imitated in front-end code marked `TEST SITE ONLY` (e.g. `app/src/helpers/lectionary1979Fallback.js`,
  `saintPicturesFallback.js`). Each switches itself off once the API sends the real field.
- Feature branches meant for upstream (e.g. `saint-images`) are merged into `test-site` with `--no-ff`; keep test-only
  code off them.
