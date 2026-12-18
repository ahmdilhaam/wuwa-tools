# Development Guide

Complements the root `DEVELOPMENT.md` (routing, i18n, data pipeline, SvelteKit 3 quirks). Read that too; it is not repeated here.

## Conventions observed in code

| Topic         | Convention (VERIFIED)                                                                                                                                                                                              |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Indentation   | Tabs. `damage.ts`: 89 tab-indented lines, 0 space-indented. (The generic "4 spaces" default does **not** apply here.)                                                                                              |
| Line endings  | LF (no CR in sampled files)                                                                                                                                                                                        |
| Language      | Identifiers + code comments English. Test names, script console output and some data comments are Indonesian.                                                                                                      |
| Components    | Svelte 5 runes (`$state`, `$derived`, `$effect`, `$props`, `$bindable`). Runes mode is forced for all non-`node_modules` files.                                                                                    |
| Imports       | `#lib/<path>.ts` with extension (package.json `imports`). Inside `src/lib/calc/` many sibling imports are relative and extensionless (`./damage`, `./build`): both styles exist, prefer `#lib/...ts` for new code. |
| Modules       | Logic in plain `.ts` (testable with vitest, no Svelte). Reactive stores use `.svelte.ts` (`weaponStore.svelte.ts`, `i18n/index.svelte.ts`).                                                                        |
| Naming        | camelCase functions, PascalCase components/types, kebab-case slugs/data files. Dictionary keys are dotted camelCase (`calc.weapon.reasonScaling`).                                                                 |
| Units         | Internal `DamageInput` = fractions; `BuildState` = percent numbers, `NumField` may be empty/null/string; `num()` coerces empty/invalid to 0.                                                                       |
| Types         | Generated data types in `src/lib/data/game/types.ts`; build-advice types in `src/lib/data/types.ts`.                                                                                                               |
| Styles        | Global `src/app.css` plus scoped `<style>` in components. CSS variables (e.g. `--text-faint`) with WCAG AA contrast (see commit bbaf516).                                                                          |
| Accessibility | Skip link, ARIA tabs pattern with arrow keys on character page, ARIA combobox in `IconSelect.svelte`. Keep these when editing.                                                                                     |

## Validation / error handling

- User numeric input: never throw; `num()` returns 0 for empty/invalid; `calculateDamage` wraps results with `safe()` (non-finite -> 0).
- URL input: `decodeShare` ignores unknown keys and invalid values; ids must match `/^[a-z0-9_-]{1,64}$/i`; enums are checked against closed sets.
- Route errors: `error(404, ...)` from `load` for unknown character slug.
- Scripts: `fail(msg)` in `sync-encore.ts` exits non-zero on bad/missing source fields; overlay apply throws on placeholder mismatch.
- No logging framework; scripts use `console.log/warn`. Site code does not log.

## State / transactions

No persistence (no localStorage/sessionStorage found by grep), no transactions. Shareable state = URL query only.

## Adding a feature (checklist)

1. Put logic in `src/lib/calc/*.ts` (or `data/`), pure and unit-tested.
2. Add strings to both dictionaries; run `bun run check`.
3. Link internally with `localize()`; format numbers with `formatNumber()`.
4. If new calculator input: add to `BuildState`, `defaultBuild()`, `toDamageInput()`, `share.ts` key table, `BuildInputs.svelte`; add share round-trip test.
5. If new page: add route under `[[lang=lang]]`, nav entry, and verify it appears in `bun run build` output for both languages.
6. `bun run test && bun run check && bun run build`.
7. Update docs per `AGENTS.md`.

Recipes: `docs/examples/`.

## Code quality gates

`bun run check` must be clean (currently 0 errors / 0 warnings across 254 files). No linter or formatter is configured; do not reformat unrelated code.

## Dependency management

bun + `bun.lock`. All deps are `devDependencies` (static output). Adding dependencies needs a reason; the site ships no runtime server deps. `.npmrc` sets `engine-strict=true` but `package.json` has no `engines` (no effect).
