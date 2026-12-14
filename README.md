# Faro CRM

Small CRM demo built with **Next.js, React and TypeScript**. All companies and people in it are fictitious.

*CRM de muestra hecho con Next.js, React y TypeScript. Todas las empresas y personas son ficticias.*

![Dashboard](docs/dashboard.png)
![Pipeline](docs/pipeline.png)

## What it does

- Dashboard with pipeline value, win rate and upcoming tasks
- Clients: search, filter, registration with validation, and a record with deals, tasks and notes
- Sales pipeline with drag and drop, plus a keyboard and touch alternative
- Tasks with due dates
- Spanish and English, light and dark theme, desktop and mobile

## Run it

Requires Node 20.9 or later and npm 10.

```bash
npm install
npm run dev     # http://localhost:3210
npm run check   # lint, types, tests and production build
```

## How it is organized

| Folder | Content |
|---|---|
| `src/lib` | Domain logic: types, reducer, validation, metrics, store. No React. |
| `src/components` | Shared interface and the hooks that connect it to the store |
| `src/app` | One folder per screen (App Router) |
| `tests` | Unit tests of the domain logic |
| `docs/decisions` | Why things are the way they are |

Data lives in the browser, so the demo needs no server or keys.
See [decision 0001](docs/decisions/0001-data-in-the-browser.md).

## What a production version would add

Authentication and roles, a database behind an API, end-to-end tests and audit history.

## How it was built

With AI coding agents (Claude Code), under the rules in [CLAUDE.md](CLAUDE.md): small changes, tests, and nothing is done until the checks pass.

---

© Juan Delgado. Published to be read; no license to reuse is granted.
