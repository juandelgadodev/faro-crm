# Rules for coding agents and people

## Architecture
- Domain logic lives in `src/lib` and never imports React.
- State changes only through actions in `src/lib/reducer.ts`.
- Components read data through the hooks in `src/components/hooks.ts`.

## Conventions
- TypeScript strict. No `any`.
- Every visible text goes through `t()` and exists in Spanish and English.
- Cards in the same grid have the same size.
- Every control works with the keyboard and has an accessible name.

## Never
- Real client data, keys or passwords in this repository.

## Done means
`npm run check` passes and the changed screen was tried in light, dark and mobile.
