# Copilot instructions

Follow [AGENTS.md](../AGENTS.md): it holds the project's layout, coding standards and the rule to run `pre-commit run`
before every commit. Setup is under "Setting up a development environment" in [README.md](../README.md), and the
frontend's commands are in [app/README.md](../app/README.md).

- `site/` is the Django API (`python manage.py runsslserver 127.0.0.1:8006`, documented at `/api/`). `app/` is the Vue
  frontend (`npm run dev`, port 5176). Run npm commands from `app/`; there is no npm project in the root or in `site/`.
- Check backend changes with `python manage.py check` and `python manage.py test`, and frontend changes with
  `npm run lint`, `npm run typecheck` and `npm run test:unit -- --run`.
- The site is no longer exported as static HTML. Do not run the root Makefile's `build` or `clean` targets.
- Only the maintainer deploys (see "Deploying" in README.md).
