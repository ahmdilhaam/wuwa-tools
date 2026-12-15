# Testing

## Inventory (VERIFIED by `bun run test --reporter=verbose` on 2026-12-15: 6 files, 96 tests, all pass)

| File | Tests | Covers |
|---|---|---|
| `src/lib/calc/damage.test.ts` | 22 | DEF%, RES piecewise, crit, enemy presets (reads `monsters.json`), end-to-end values, skill picker helpers |
| `src/lib/calc/echoScore.test.ts` | 15 | roll tables (cross-checked against `substatRows`), `parsePriority`, `scoreEcho`, uses real `characters.json` |
| `src/lib/calc/share.test.ts` | 11 | encode, round-trip, ignoring unknown/invalid params |
| `src/lib/calc/skills.test.ts` | 3 | `sumAllSkillsMv` |
| `src/lib/calc/weapon.test.ts` | 14 | `scopeMatches`, `weaponContribution`, `toDamageInput` with weapons |
| `scripts/sync-encore.test.ts` | 31 | `encore-helpers` parsing, number templates, overlays, and shape checks over generated JSON |

No component, e2e, or browser tests. No coverage config. CI (`.github/workflows/ci.yml`) runs `bun run test`, `check`, `build`. Test names are mostly Indonesian.

## Commands

```sh
bun install          # required first on a fresh checkout/worktree: without node_modules `bun run test` fails with "command not found: vitest"
bun run test         # vitest run (default config; no vitest config file; picks up src/ and scripts/)
bun run check        # svelte-kit sync + svelte-check; baseline 254 files, 0 errors, 0 warnings
bun run build        # prerender smoke test: succeeded, 134 index.html, ~9 MB
bunx vitest run src/lib/calc/damage.test.ts   # single file
```

## Strategy

- Logic is pure TS, tested directly with plain `describe/it/expect`; no mocks, no network, no DB, no fixtures/factories. Test data comes from the committed JSON.
- `sync-encore.test.ts` never calls the network (only helpers and committed files).
- Changing i18n keys: the type system is the test; `bun run check` fails on missing/extra keys between `id` and `en`.
- Changing generated data: run tests; they assert structural invariants of the JSON.

## Where to add tests

| Change | Add |
|---|---|
| Formula / weapon / skill logic | next to module in `src/lib/calc/*.test.ts` |
| New `BuildState` field | round-trip case in `share.test.ts` |
| Sync/parse helper | `scripts/sync-encore.test.ts` |
| New echo substat / priority parsing | `echoScore.test.ts` |

## Common failures

- `command not found: vitest`: run `bun install`.
- Tests depending on data fail after `bun run sync`: data changed upstream (e.g. enemy preset names such as `mourning-aix`, `DEFAULT_ENEMY_ID`). Inspect the diff of `src/lib/data/game/`.
- `vite preview` serves stale files after rebuild: restart it (known; noted in `DEVELOPMENT.md`).
- `svelte-check` reports missing dictionary key: add it to both `*.id.ts` and `*.en.ts`.
