---
name: data-sync
description: Refresh generated game data and Indonesian translation overlays for WuWa Tools after a game patch (bun run sync, i18n extract/apply, convert-characters).
---

# Data sync (replaces "database migration": there is no database)

## When to use

New patch, new character/weapon, changed skill text, or regenerating `src/lib/data/characters.json` from `reference/`.

## Required context

`DEVELOPMENT.md` (Updating data, Translations), `docs/DATA_MODEL.md`, `docs/examples/DATA_SYNC.md`.

## Workflow

1. Network is required for `bun run sync` (to `api-v2.encore.moe`). Do not run it unless the task is a data refresh.
2. `bun run sync` (add `--no-cache` to refetch). Read the summary and untranslated count.
3. `bun run i18n:extract`, fill `src/lib/data/i18n/**/<slug>.id.json` following `glossary.md`, then `bun run i18n:apply` (`--list` for missing).
4. Build advice: edit `reference/wuwa-core/references/characters/*.md`, run `bun scripts/convert-characters.ts`, read the gap report.
5. Review `git diff --stat src/lib/data static/img`.
6. Update hardcoded counts on the home page if they changed.

## Validation

`bun run test && bun run check && bun run build`. Confirm `meta.json` counts match expectations and no unexpected deletions in the diff.

## Common mistakes

Hand-editing generated JSON; committing only part of the generated set (data + i18n overlays must go together); changing placeholders in translations; forgetting that enemy ids/names are used as defaults and in shared links; running sync with no network and trusting stale cache.
