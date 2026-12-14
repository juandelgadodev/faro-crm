# 0001. Keep the demo data in the browser

**Status:** accepted

## Context
This is a public demo. It has to run with no accounts, keys or hosting costs, and it must hold no real data.

## Decision
State is kept by a small external store that persists to `localStorage`. The interface only uses
`subscribe`, `getSnapshot` and `dispatch`.

## Consequences
- Anyone can run it in two commands and reset it at any time.
- Data is not shared between devices and there is no access control.
- Moving to an API means replacing `src/lib/store.ts` and handling loading and error states.
