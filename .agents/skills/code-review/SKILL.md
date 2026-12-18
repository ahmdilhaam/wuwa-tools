---
name: code-review
description: Review a change to WuWa Tools against repo conventions, damage-formula rules, i18n/share-link requirements, and test/build gates.
---

# Code review

## When to use

Reviewing a diff or PR before merge.

## Required context

`AGENTS.md` (mandatory conventions), `docs/BUSINESS_LOGIC.md` (if formulas/weapons/scorer touched), `docs/ARCHITECTURE.md` (layer boundaries).

## Workflow

1. List changed files; flag edits to generated paths (`src/lib/data/game/**`, `characters.json`, `*.source.json`, `static/img/**`) that are not the output of a script run.
2. Imports: `#lib/...ts`, no `$lib`; `calc/` modules stay free of Svelte imports.
3. Units: `BuildState` percent vs `DamageInput` fraction; formula order unchanged unless intended (DEF reduction before ignore, additive bonus pool, RES piecewise).
4. i18n: key in both dictionaries; internal links via `localize()`; no hardcoded user text.
5. Share links: new `BuildState` field has a unique short key and round-trip test; decoding stays tolerant.
6. Prerender safety: no `window`/`location` outside `onMount`/effects; dynamic routes have `entries()`; heavy JSON stays lazy.
7. Security: any `{@html}` goes through `escapeHtml`/`inlineMd`; no new third-party runtime requests without discussion.
8. Tests: behavior changes have tests; no wording/implementation-pinning tests.
9. Docs: affected `docs/` pages and `docs/AI/CURRENT_TASK.md` updated.

## Validation

Run `bun run test`, `bun run check`, and `bun run build` for routing/data changes; report what was and was not run.

## Common mistakes

Approving a data diff without checking `meta.json` counts; missing the English dictionary; overlooking that weapon toggle indices in shared links depend on parser output order.
