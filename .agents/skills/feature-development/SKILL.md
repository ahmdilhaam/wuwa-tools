---
name: feature-development
description: Implement a feature or fix in the WuWa Tools SvelteKit static site (calculator logic, pages, i18n, shareable URL state). Use for any change under src/.
---

# Feature development (WuWa Tools)

## When to use

Any code change in `src/lib/calc`, `src/lib/data`, `src/lib/i18n`, `src/routes`, or `src/lib/ui`. Not for data refresh (see `data-sync`).

## Required context

`AGENTS.md`, `docs/DEVELOPMENT_GUIDE.md`; `docs/BUSINESS_LOGIC.md` if touching formulas; `docs/examples/ADD_PAGE.md` or `ADD_CALCULATOR_INPUT.md` for the matching recipe.

## Workflow

1. Read the existing module and its `*.test.ts` before editing; match tabs, `#lib/...ts` imports, runes.
2. Put logic in pure `.ts` (no Svelte imports) under `src/lib/calc/`; keep percent (UI) vs fraction (engine) units straight.
3. Add strings to both `*.id.ts` and `*.en.ts`; use `t()`, `localize()`, `formatNumber()`, `gameText()`.
4. New `BuildState` field: add a short key to `share.ts` and a round-trip test.
5. New route: nav entry, `entries()` for dynamic params, check both languages are generated.
6. Do not hand-edit generated data.
7. Add or update tests only where behavior changes.

## Validation

```sh
bun run test && bun run check && bun run build
```

For UI: run `bun run dev`, open the page in `/` and `/en/`, check the URL query round-trip on the calculator.

## Common mistakes

`$lib` imports; missing `.ts` extension; hardcoded paths without `localize()`; key only in one dictionary; fraction stored in `BuildState`; reading `location` during prerender; eager import of `weapons.json` or skill JSONs; `replaceState` instead of `goto(..., { shallow: true, replace: true })`.
