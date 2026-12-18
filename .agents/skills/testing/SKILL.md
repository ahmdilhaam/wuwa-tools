---
name: testing
description: Run and write tests for WuWa Tools (vitest unit tests over pure calc/data logic, svelte-check, build smoke test).
---

# Testing

## When to use

Before finishing any change, or when adding tests for new logic.

## Required context

`docs/TESTING.md`, `docs/examples/WRITE_TEST.md`.

## Workflow

1. `bun install` if `node_modules` is missing.
2. Write tests next to the module (`src/lib/calc/<name>.test.ts`; script helpers in `scripts/`). Use `{ ...defaultBuild(), ...overrides }` for builds. No network, no mocks needed.
3. Run narrow first: `bunx vitest run <file>`, then `bun run test`.
4. Run `bun run check` (must stay at 0 errors, 0 warnings).
5. If routes, data or i18n changed: `bun run build`.

## Validation

Baseline at 2026-12-15: 96 tests passing, svelte-check 0/0 on 254 files, 134 prerendered pages.

## Common mistakes

Snapshotting data that changes with each sync; testing wiring instead of behavior; putting logic in `.svelte` files where it cannot be unit-tested; forgetting share round-trip tests for new `BuildState` fields.
